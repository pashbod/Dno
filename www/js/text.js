'use strict';
// Усі тексти гри: українська й англійська

// знахідки попередньої бригади. d: глибина; pic: малюнок; c: вибір (min: хвилини видобутку, gem: самоцвіти)
const FINDS=[
{id:'pick',d:9,pic:'pick',uk:['Старе кайло','Руків’я ще пахне димом. Отже, хтось копав тут до нас.'],en:['An old pickaxe','The handle still smells of smoke. So someone dug here before us.']},
{id:'days',d:60,pic:'tally',uk:['Риски на стіні','Сорок три дні. Останню риску не доведено до кінця.'],en:['Marks on the wall','Forty-three days. The last mark was never finished.']},
{id:'pot',d:150,pic:'pot',uk:['Казанок на дев’ятьох','Ложок у ньому десять.'],en:['A pot for nine','There are ten spoons in it.']},
{id:'l1',d:240,pic:'note',uk:['Записка Лаї, перша','«Бригадо, не бійтеся темряви. Вона тут єдина не вдає когось іншого».'],en:['Laia’s first note','“Crew, do not fear the dark. It is the only thing here that never pretends.”']},
{id:'feet',d:340,pic:'feet',uk:['Сліди в піску','Ведуть лише вниз. Назад не повернувся ніхто.'],en:['Footprints in the sand','They only lead down. Nobody walked back.']},
{id:'door',d:480,pic:'door',uk:['Замуровані двері','Цеглу клали зсередини. За дверима щось пересипається.'],en:['A bricked-up door','The bricks were laid from the inside. Something shifts behind it.'],
 c:[{uk:['Відчинити','Комора, повна руди. Вони замурували її від себе.'],en:['Open it','A storeroom full of ore. They sealed it from themselves.'],min:40},{uk:['Не чіпати','Зранку під дверима лежали самоцвіти. Наче подяка.'],en:['Leave it','In the morning there were gems at the door. Like a thank-you.'],gem:6}]},
{id:'toy',d:640,pic:'toy',uk:['Дерев’яний коник','На череві вирізано твоє ім’я. Почерк дитячий.'],en:['A wooden horse','Your name is carved on its belly. In a child’s hand.']},
{id:'l2',d:760,pic:'note',uk:['Записка Лаї, друга','«Щоночі о третій хтось стукає знизу. Сьогодні я відповіла».'],en:['Laia’s second note','“Every night at three something knocks from below. Tonight I knocked back.”']},
{id:'lamp',d:900,pic:'lamp',uk:['Ліхтар у кризі','Він досі горить. Криги навколо нього сто років.'],en:['A lantern in the ice','It is still burning. The ice around it is a hundred years old.']},
{id:'mirror',d:1080,pic:'mirror',uk:['Відображення','У кризі видно людину з кайлом. Вона повторює твої рухи, але завжди на мить раніше.'],en:['A reflection','There is a digger in the ice. It repeats your moves, always a moment early.']},
{id:'ear',d:1250,pic:'ear',uk:['Крига гуде','Якщо притулитися вухом, чути стукіт. Три удари, пауза, три удари.'],en:['The ice hums','Press your ear to it and you hear knocking. Three, a pause, three.'],
 c:[{uk:['Відповісти','Стукіт замовк. А потім стало чути сміх, дуже знайомий.'],en:['Knock back','The knocking stopped. Then came laughter, very familiar.'],gem:8},{uk:['Мовчати й копати','Бригада налягла на кайла, щоб не чути.'],en:['Stay quiet and dig','The crew swung harder, so as not to hear.'],min:45}]},
{id:'l3',d:1430,pic:'note',uk:['Записка Лаї, третя','«Нас дев’ятеро, а в списку десятий. Ім’я я знаю. Його ще ніхто не носить».'],en:['Laia’s third note','“There are nine of us and ten names on the list. I know the tenth. Nobody has it yet.”']},
{id:'bell',d:1600,pic:'bell',uk:['Тріснутий дзвін','Він дзвонить, коли згори хтось копає. Зараз він дзвонить.'],en:['A cracked bell','It rings when someone digs above. It is ringing now.']},
{id:'anvil',d:1800,pic:'anvil',uk:['Ковадло з клеймом','Це клеймо нашої кузні. Ми цього ковадла ще не кували.'],en:['A stamped anvil','It bears our forge’s mark. We have not made this anvil yet.']},
{id:'l4',d:2050,pic:'note',uk:['Записка Лаї, обірвана','«Якщо чуєте стукіт згори, в жодному разі не»'],en:['Laia’s torn note','“If you hear knocking from above, whatever you do, do not”']},
{id:'hand',d:2380,pic:'hand',uk:['Відбиток долоні','На воротах, з того боку. Метал іще теплий.'],en:['A handprint','On the gate, from the other side. The metal is still warm.']}];

const GUARD=[
{uk:['Коренастий','Давно ніхто не стукав. Корінь пропустить, коли розчистите старий колодязь.','Вода пішла. Ідіть і ви. Тільки не кажіть їй, що я спав.'],en:['Rootward','Nobody has knocked in ages. The root will part once you clear the old well.','The water runs. Go on, then. Just don’t tell her I was asleep.']},
{uk:['Піскун','Три таблички впали. Я пам’ятаю, що на них. Не пам’ятаю, в якому порядку.','Складено. Там написано «не копай». Ну, це вже ваша справа.'],en:['Sandkeeper','Three tablets fell. I remember the words. Not the order.','All set. It says “do not dig”. Well, that is your business now.']},
{uk:['Крижана пані','Минулі не засвітили ліхтарів. Я бачила, як вони йшли повз. Засвітіть п’ять.','Тепер я вас бачу. І того, хто йде за вами, теж.'],en:['The Ice Lady','The last ones lit no lanterns. I watched them walk past. Light five.','Now I can see you. And the one behind you, too.']},
{uk:['Дзвонар','Скуйте мені дзвін. Старий тріснув, коли вона постукала у відповідь.','Чуєте? Це не я дзвоню.'],en:['The Bellringer','Forge me a bell. The old one cracked when she knocked back.','Hear that? I am not the one ringing.']}];

const NAMES={uk:['Орися','Тиміш','Дзвінка','Лук’ян','Меланка','Остап','Рута','Захар','Соломія','Панас','Яринка','Гнат','Уляна','Мирон','Веста','Клим','Любава','Северин','Одарка','Юхим','Зоряна','Лесько','Христя','Данило'],
 en:['Orysia','Tymish','Dzvinka','Lukian','Melanka','Ostap','Ruta','Zakhar','Solomia','Panas','Yarynka','Hnat','Uliana','Myron','Vesta','Klym','Liubava','Severyn','Odarka','Yukhym','Zoriana','Lesko','Khrystia','Danylo']};
const TALK={uk:[
 ['Корінь щойно ворухнувся. Чи то я втомився?','Гарний ґрунт. М’який, як хліб.','Мама казала: йди в пекарі.','Чуєте цвіркуна? Він теж униз іде.'],
 ['Пісок у чоботях, пісок у супі.','Тут хтось уже підмітав.','Раз, два, взяли! А хто сказав «три»?','Спекотно. А ми ж під землею.'],
 ['Моя пара пішла вниз. Мабуть, за нами.','Крига показала мені мене старим.','Не лижіть стіну. Просто повірте.','Ліхтар гріє краще за куртку.'],
 ['Підлога тепла. Аж занадто.','Дзвін. Знову. Ви теж чули?','Лава пахне яблуками. Дивно.','Ще трохи, і буде дно. Вчора я теж так казав.']],
 en:[
 ['That root just moved. Or am I tired?','Good soil. Soft as bread.','Mum told me to be a baker.','Hear that cricket? It is going down too.'],
 ['Sand in my boots, sand in the soup.','Someone has swept here already.','One, two, heave! Who said “three”?','It is hot. And we are underground.'],
 ['My breath went down. Following us, I think.','The ice showed me myself, but old.','Do not lick the wall. Just trust me.','A lantern beats a coat.'],
 ['The floor is warm. Too warm.','The bell. Again. You heard it?','The lava smells of apples. Odd.','A bit more and we hit the bottom. I said that yesterday too.']]};

const T={
uk:{name:'Дно',back2:'Ще раз «Назад», щоб вийти',w0:'Джунглі',w1:'Піски',w2:'Лід',w3:'Вулкан',m:'м',min:'хв',h:'год',s:'с',lv:'рів. {n}',build:'Збудувати',max:'найвищий',
 pick:'Кайла',crew:'Бригада',forge:'Кузня',lift:'Підйомник',food:'Їдальня',lamp:'Ліхтарня',museum:'Музей',
 pickI:'сильніший удар',crewI:'ще один копач',forgeI:'+15% до сили',liftI:'+12% руди',foodI:'+1 год без тебе',lampI:'самоцвіти в породі',museumI:'сила за знахідки',
 joins:'{n} тепер у бригаді',perMin:'{n} за хв',hold:'Тримай палець на породі, щоб копати швидше',best:'Найвигідніше: {n}',wait:'ще {t}',
 finds:'Знахідки',look:'Одяг',set:'Налаштування',close:'Закрити',take:'Забрати',onward:'Копати далі',found:'Знайдено {a} з {b}',nofind:'Тут буде все, що залишила перша бригада.',
 deep:'Глибше',rich:'Багатше',deepI:'швидкість ×2,2',richI:'руда ×3',vein:'Дві жили. Куди копаємо?',
 give:'Дати {n} руди',giveT:'Бригада впорається за {t}. Руду копаємо далі.',busy:'{n} чекає. Лишилося {t}',opened:'Ворота відчинено',need:'Бракує {n} руди',
 night:'Поки тебе не було',nightT:'Минуло {t}',nightM:'+{n} м',nightO:'+{n} руди',nightG:'+{n} самоцвітів',nightF:'І дещо знайшли.',nightFull:'Бригада працювала {n} год, а потім пішла спати. Їдальня подовжить зміну.',nightGate:'Уперлися у ворота й копали руду збоку.',
 leave:'Без тебе копатимуть ще {n} год',rise:'Нова експедиція',riseI:'сила ×{n}',riseT:'Підняти ідола нагору й почати нову шахту. Усе піде у {n} раза швидше.',riseKeep:'Лишаються: знахідки, відчинені ворота, їдальня, ліхтарня, музей.',riseLose:'Спочатку: глибина, руда, кайла, бригада, кузня, підйомник.',riseGo:'Почати',riseNo:'Ще покопаю',riseHint:'До наступних воріт ще {t}. Нова експедиція дійде швидше.',exp:'Експедиція {n}',
 end:'Ворота п’ятого світу',endT:'Стукіт уже зовсім поруч. Три удари, пауза, три удари. Проба закінчується тут.',endQ:'Як гадаєш, що на дні?',endGo:'Лишитися в шахті',
 music:'Музика',sfx:'Звуки',buzz:'Вібрація',calm:'Менше руху',lang:'Мова',reset:'Почати гру спочатку',resetQ:'Точно стерти все? Натисни ще раз',test:'Для перевірки',t8:'Минуло 8 годин',t10:'Руда ×10',
 surf:'Поверхня',town:'Містечко',dig:'Вибій',l0:'Полотняний',l1:'Морський',l2:'Нічний',l3:'Святковий',wear:'Вдягнути',worn:'Вдягнуто',gems:'самоцвіти',locked:'Відкриється на {n} м',tapStart:'Торкнись землі',sum:'Нові знахідки: {n}',glint:'Самоцвіт!',glintO:'+{n} руди'},
en:{name:'The Bottom',back2:'Press back again to exit',w0:'Jungle',w1:'Sands',w2:'Ice',w3:'Volcano',m:'m',min:'min',h:'h',s:'s',lv:'lv {n}',build:'Build',max:'top level',
 pick:'Picks',crew:'Crew',forge:'Forge',lift:'Hoist',food:'Canteen',lamp:'Lantern shop',museum:'Museum',
 pickI:'a stronger swing',crewI:'one more digger',forgeI:'+15% power',liftI:'+12% ore',foodI:'+1 h while away',lampI:'gems in the rock',museumI:'power from finds',
 joins:'{n} joins the crew',perMin:'{n} per min',hold:'Hold your finger on the rock to dig faster',best:'Best value: {n}',wait:'{t} to go',
 finds:'Finds',look:'Clothes',set:'Settings',close:'Close',take:'Take it',onward:'Keep digging',found:'Found {a} of {b}',nofind:'Everything the first crew left behind will be here.',
 deep:'Deeper',rich:'Richer',deepI:'speed ×2.2',richI:'ore ×3',vein:'Two veins. Which way?',
 give:'Give {n} ore',giveT:'The crew needs {t}. Ore keeps coming.',busy:'{n} is waiting. {t} left',opened:'The gate is open',need:'{n} ore short',
 night:'While you were away',nightT:'{t} passed',nightM:'+{n} m',nightO:'+{n} ore',nightG:'+{n} gems',nightF:'And they found something.',nightFull:'The crew worked {n} h, then went to bed. The canteen makes shifts longer.',nightGate:'They hit the gate and mined ore on the side.',
 leave:'They will dig {n} h without you',rise:'New expedition',riseI:'power ×{n}',riseT:'Bring the idol up and start a new shaft. Everything goes {n} times faster.',riseKeep:'You keep: finds, open gates, canteen, lantern shop, museum.',riseLose:'Starts over: depth, ore, picks, crew, forge, hoist.',riseGo:'Begin',riseNo:'Not yet',riseHint:'The next gate is {t} away. A new expedition gets there sooner.',exp:'Expedition {n}',
 end:'Gate of the fifth world',endT:'The knocking is very close now. Three, a pause, three. The trial ends here.',endQ:'What do you think is at the bottom?',endGo:'Stay in the shaft',
 music:'Music',sfx:'Sounds',buzz:'Vibration',calm:'Less motion',lang:'Language',reset:'Start over',resetQ:'Erase everything? Press again',test:'For testing',t8:'8 hours pass',t10:'Ore ×10',
 surf:'Surface',town:'Town',dig:'Dig face',l0:'Canvas',l1:'Navy',l2:'Night',l3:'Festive',wear:'Wear',worn:'Wearing',gems:'gems',locked:'Opens at {n} m',tapStart:'Tap the ground',sum:'New finds: {n}',glint:'A gem!',glintO:'+{n} ore'}};
let lang='uk';
const tr=(k,v={})=>(T[lang][k]??T.uk[k]??k).replace(/\{(\w+)\}/g,(_,q)=>v[q]??'');
const num=n=>{const u=lang==='uk'?['',' тис.',' млн',' млрд',' трлн',' квдр']:['','K','M','B','T','Q'];let i=0;while(n>=1000&&i<u.length-1){n/=1000;i++}
  const s=i===0?(n<10?(Math.floor(n*10)/10):Math.floor(n)):n<100?Math.floor(n*10)/10:Math.floor(n);return String(s).replace('.',lang==='uk'?',':'.')+u[i]};
const dur=min=>{if(!isFinite(min))return'∞';if(min<1)return Math.max(1,Math.ceil(min*60))+' '+tr('s');if(min<60)return Math.ceil(min)+' '+tr('min');const h=min/60;if(h>=48)return Math.round(h/24)+(lang==='uk'?' дн':' days');return Math.floor(h)+' '+tr('h')+(h<10&&Math.round(min%60)?' '+Math.round(min%60)+' '+tr('min'):'')};
