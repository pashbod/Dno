import { test, expect, type Page } from '@playwright/test';

let errors: string[];
const D = '(window.__dno)';
test.beforeEach(async ({ page }) => { errors = []; page.on('pageerror', e => errors.push(e.message)); });
test.afterEach(() => expect(errors).toEqual([]));
const open = async (page: Page, g: any = {}, lv: any = {}) => {
  await page.goto('/'); await expect(page.locator('#load')).toBeHidden();
  await page.evaluate(([g, lv]) => { const D = (window as any).__dno, G = D.G; D.flight = null; Object.assign(G, { seen: { hold: 1, find: 1, intro: 1 } }, g); Object.assign(G.lv, lv); G.best = Math.max(G.best, G.d); G.last = Date.now(); D.go('dig'); D.cam = D.digY(); D.dock(1); D.hud(); }, [g, lv]);
};
const pause = (page: Page) => page.evaluate(() => { (window as any).__stop = 1; });

test('перша купівля доступна раніше ніж за хвилину', async ({ page }) => {
  await open(page); await pause(page);
  const s = await page.evaluate(() => { const D = (window as any).__dno; let t = 0; while (D.G.ore < 15 && t < 120) { D.tick(.1); t += .1; } return t; });
  expect(s).toBeLessThan(60);
  await page.locator('.card').first().click();
  expect(await page.evaluate(() => (window as any).__dno.G.lv.pick)).toBe(1);
});

test('палець на породі пришвидшує копання в 1,5 раза', async ({ page }) => {
  await open(page); await pause(page);
  const r = await page.evaluate(() => { const D = (window as any).__dno, G = D.G, run = (h: number) => { G.d = 0; D.V.hold = h; for (let i = 0; i < 100; i++) D.tick(.05); return G.d; }; const a = run(0); return run(1) / a; });
  expect(r).toBeGreaterThan(1.45); expect(r).toBeLessThan(1.55);
});

test('година офлайн дає 60% від години на екрані', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const D = (window as any).__dno, mk = () => Object.assign(D.newGame(0), { d: 350, best: 350, open: [1, 0, 0, 0], lv: { pick: 10, crew: 3, forge: 4, lift: 2, food: 0, lamp: 0, museum: 0 } });
    const a = mk(), b = mk(); for (let i = 0; i < 1200; i++) D.step(a, .05); const o = D.offline(b, 36e5); return [(b.ore / a.ore), (b.d - 350) / (a.d - 350), o.m];
  });
  expect(r[0]).toBeGreaterThan(.5); expect(r[0]).toBeLessThan(.65); expect(r[1]).toBeGreaterThan(.55); expect(r[1]).toBeLessThan(.7);
});

test('офлайн: межа, годинник назад, без подвійного нарахування', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const D = (window as any).__dno, H = 36e5, mk = () => Object.assign(D.newGame(100 * H), { lv: { pick: 5, crew: 1, forge: 0, lift: 0, food: 0, lamp: 0, museum: 0 } });
    const a = mk(), b = mk(), c = mk(); const eight = D.offline(a, 108 * H).ore, week = D.offline(b, 268 * H);
    const back = D.offline(c, 50 * H).ore, again = D.offline(c, 50 * H).ore; return { same: Math.abs(week.ore / eight - 1) < .02, full: week.full, back, again, ore: c.ore };
  });
  expect(r).toEqual({ same: true, full: true, back: 0, again: 0, ore: 0 });
});

test('бригада не проходить крізь зачинені ворота, а за ніч добуває руду', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const D = (window as any).__dno, G = Object.assign(D.newGame(0), { d: 290, best: 290 }); Object.assign(G.lv, { pick: 40, crew: 10, forge: 12 }); const o = D.offline(G, 8 * 36e5); return { d: G.d, ore: o.ore > 1000, ev: o.ev.filter((e: any) => e.k === 'reach').length }; });
  expect(r).toEqual({ d: 300, ore: true, ev: 1 });
});

test('завдання сторожа триває офлайн і відчиняє ворота', async ({ page }) => {
  await open(page, { d: 300, best: 300, ore: 5000 }, { pick: 8 });
  await expect(page.locator('.gate b').first()).toHaveText('Коренастий');
  await page.locator('#give').click();
  expect(await page.evaluate(() => (window as any).__dno.G.quest.left)).toBeGreaterThan(1.9);
  await page.evaluate(() => { const D = (window as any).__dno; D.G.last -= 10 * 6e4; D.back(); });
  expect(await page.evaluate(() => (window as any).__dno.G.open[0])).toBe(1);
  await expect(page.locator('#card')).toBeVisible({ timeout: 9000 });
});

test('усі знахідки трапляються по дорозі, і кожну можна забрати', async ({ page }) => {
  await open(page); await pause(page);
  const n = await page.evaluate(() => { const D = (window as any).__dno, G = Object.assign(D.newGame(0), { open: [1, 1, 1, 1], mult: 1e9 }); Object.assign(G.lv, { pick: 50 }); for (let i = 0; i < 4000; i++) D.step(G, .05); return [G.bag.length, D.FINDS.length, G.d]; });
  expect(n).toEqual([16, 16, 2400]);
  for (const id of await page.evaluate(() => (window as any).__dno.FINDS.map((f: any) => f.id))) {
    await page.evaluate(id => (window as any).__dno.findCard(id), id); await expect(page.locator('#card h2')).toBeVisible();
    await page.locator('#card button').first().click(); if (await page.locator('#card button').count()) await page.locator('#card button').first().click(); await expect(page.locator('#veil')).toBeHidden(); await page.waitForTimeout(170);
  }
  expect(await page.evaluate(() => Object.keys((window as any).__dno.G.found).length)).toBe(16);
});

test('нова експедиція лишає своє і множить силу', async ({ page }) => {
  await open(page, { d: 1510, best: 1510, open: [1, 1, 1, 0], found: { pick: 1 }, ore: 9 }, { pick: 30, crew: 9, forge: 9, food: 2, lamp: 1 });
  await page.locator('#rise').click(); await page.locator('#card button').first().click();
  expect(await page.evaluate(() => { const G = (window as any).__dno.G; return { d: G.d < 5, m: G.mult, lv: [G.lv.pick, G.lv.food, G.lv.lamp], open: G.open, f: G.found.pick, e: G.exp }; })).toEqual({ d: true, m: 2.2, lv: [0, 2, 1], open: [1, 1, 1, 0], f: 1, e: 2 });
});

test('збереження переживає перезапуск і пошкоджений запис', async ({ page }) => {
  await open(page, { d: 77, best: 77, ore: 55 }, { pick: 6 });
  await page.reload(); await expect(page.locator('#load')).toBeHidden();
  expect(await page.evaluate(() => { const G = (window as any).__dno.G; return [G.lv.pick, G.d >= 77]; })).toEqual([6, true]);
  await page.evaluate(() => { const s = localStorage.getItem('dno-1')!; (window as any).__stop = 1; localStorage.setItem('dno-1-b', s); addEventListener('pagehide', () => localStorage.setItem('dno-1', s.slice(0, 40))); });
  await page.reload(); await expect(page.locator('#load')).toBeHidden();
  expect(await page.evaluate(() => (window as any).__dno.G.lv.pick)).toBe(6);
});

test('дотик до кімнати будує її, свайп лише гортає', async ({ page }) => {
  await open(page, { d: 60, best: 60, ore: 4000 }, { pick: 5 });
  await page.locator('#toTown').click(); await page.waitForTimeout(900);
  const y = await page.evaluate(() => { const D = (window as any).__dno, b = document.getElementById('box')!.getBoundingClientRect(); return (2 - D.cam) * b.width / 9; });
  await page.mouse.move(180, y); await page.mouse.down(); await page.mouse.move(180, y - 60, { steps: 5 }); await page.mouse.up();
  expect(await page.evaluate(() => (window as any).__dno.G.lv.forge)).toBe(0);
  await page.locator('#toTown').click(); await page.waitForTimeout(900);
  const y2 = await page.evaluate(() => { const D = (window as any).__dno, b = document.getElementById('box')!.getBoundingClientRect(); return (2 - D.cam) * b.width / 9; });
  await page.mouse.click(180, y2);
  expect(await page.evaluate(() => (window as any).__dno.G.lv.forge)).toBe(1);
});

test('обидві мови повні', async ({ page }) => {
  await open(page);
  expect(await page.evaluate(() => { const D = (window as any).__dno, bad: string[] = []; for (const k in D.T.uk) if (!D.T.en[k]) bad.push(k); for (const f of D.FINDS) for (const l of ['uk', 'en']) { if (!f[l]?.[1]) bad.push(f.id + l); for (const c of f.c || []) if (!c[l]?.[1]) bad.push(f.id + l); } for (const l of ['uk', 'en']) if (D.TALK[l].flat().length !== 16) bad.push(l); return bad; })).toEqual([]);
});

for (const [w, h] of [[320, 568], [360, 640], [390, 844], [430, 932], [800, 1280]]) for (const lang of ['uk', 'en']) test(`панель уміщається ${w}×${h} ${lang}`, async ({ page }) => {
  await page.setViewportSize({ width: w, height: h });
  await open(page, { d: 2100, best: 2100, open: [1, 1, 1, 0], ore: 3e9, lang }, { pick: 70, crew: 23, forge: 36, lift: 20, food: 3, lamp: 4, museum: 3 });
  await page.evaluate(l => { const s = document.querySelector('#sheet') as any; (window as any).__dno.book('set'); const q = s.querySelector('select'); q.value = l; q.dispatchEvent(new Event('input', { bubbles: true })); s.hidden = true; }, lang);
  for (const z of ['#toDig', '#toTown']) {
    await page.locator(z).click(); await page.waitForTimeout(200);
    expect(await page.evaluate(() => { const B = document.getElementById('box')!.getBoundingClientRect(), bad: string[] = []; for (const e of document.querySelectorAll('#dock button, #dock b, #dock em, #dock small')) { const r = e.getBoundingClientRect(); if (r.width && (r.left < B.left - 1 || r.right > B.right + 1 || r.bottom > B.bottom + 1 || e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')) bad.push(e.className + '|' + e.textContent); } const d = document.getElementById('dock')!.getBoundingClientRect(); if (d.height > B.height * .62) bad.push('панель зависока ' + d.height / B.height); return bad; })).toEqual([]);
  }
});

test('двадцять хвилин гри без помилок у всіх світах', async ({ page }) => {
  await open(page); await pause(page);
  for (const [d, o] of [[5, [0, 0, 0, 0]], [400, [1, 0, 0, 0]], [900, [1, 1, 0, 0]], [1600, [1, 1, 1, 0]], [2400, [1, 1, 1, 1]]]) await page.evaluate(([d, o]) => {
    const D = (window as any).__dno, G = D.G; Object.assign(G, { d, best: d, open: o, ore: 1e5 }); Object.assign(G.lv, { pick: 12, crew: 7, forge: 6, lift: 4, food: 2, lamp: 2, museum: 1 });
    for (const z of ['dig', 'town', 'surf', 'dig']) { D.go(z); for (let i = 0; i < 60; i++) { D.tick(1 / 30); D.draw(1 / 30); } } for (let y = -10; y < D.digY(); y += 3) { D.cam = y; D.draw(.02); } for (let i = 0; i < 2400; i++) D.tick(.1);
  }, [d, o] as any);
});

test('гра відкривається без інтернету', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  await page.waitForFunction(() => (document.querySelector('#load') as HTMLElement).hidden);
  expect(await page.evaluate(() => typeof (window as any).__dno)).toBe('object');
});

test('кнопка «Назад» в Android: закриває щоденник, вертає до вибою, потім пропонує вийти', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => !!(window as any).__dno);
  const r = await page.evaluate(() => { const D = (window as any).__dno; D.flight = null; D.go('town'); D.book('set'); const o: any[] = [];
    D.goBack(); o.push(document.querySelector<HTMLElement>('#sheet')!.hidden, document.querySelector('#toTown')!.classList.contains('on'));
    D.goBack(); o.push(document.querySelector('#toDig')!.classList.contains('on'));
    D.goBack(); o.push(document.querySelector('#toast')!.textContent); return o; });
  expect(r).toEqual([true, true, true, 'Ще раз «Назад», щоб вийти']);
});
