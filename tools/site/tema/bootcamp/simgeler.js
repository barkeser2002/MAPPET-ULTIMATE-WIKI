/* Mappet Bootcamp: piksel simgeler ve blok dokuları.
   Hepsi burada çizilir; oyunun kendi dosyalarından alınmış hiçbir şey yoktur. */
(function () {
  'use strict';

  var RENK = {
    k: '#1b1a17', w: '#ffffff', l: '#d9d9d2', g: '#96968d', d: '#53534c', c: '#6ff0f0', C: '#1c9aa8', r: '#e2362f', R: '#8d1715',
    p: '#ffa3a8', y: '#ffe763', Y: '#dc9b17', o: '#f08d2a', O: '#a8571d', b: '#8c5c2d', B: '#573616', n: '#d8a767', N: '#f3dcaa',
    e: '#58cc5c', E: '#1f7a37', u: '#4b7df0', U: '#20398c', v: '#a55be0', V: '#4c2379', h: '#2b2b28', H: '#46463f'
  };

  // Her simge 12 satır, satırda 12 harf; nokta saydamdır.
  var SIMGE = {
    kafa: 'kkkkkkkkkkkk|kBBBBBBBBBBk|kBBBBBBBBBBk|kBBBBBBBBBBk|kBnnnnnnnnBk|knnnnnnnnnnk|knwwunnuwwnk|knwwunnuwwnk|knnnnbbnnnnk|knnbnnnnbnnk|knnnbbbbnnnk|kkkkkkkkkkkk',
    kilit: '............|...kkkkkk...|..kggggggk..|..kgkkkkgk..|..kgk..kgk..|.kkkkkkkkkk.|.kyyyyyyyyk.|.kyyykkyyYk.|.kyyykkyyYk.|.kyyyyyyYYk.|.kkkkkkkkkk.|............',
    kalp: '............|..kkk..kkk..|.krrpkkrrrk.|.krpprrrrrk.|.krrrrrrrRk.|.krrrrrrrRk.|..krrrrrRk..|...krrrRk...|....krRk....|.....kk.....|............|............',
    yarimkalp: '............|..kkk..kkk..|.krrpkkhhhk.|.krpprhhhhk.|.krrrrhhhhk.|.krrrrhhhhk.|..krrrhhhk..|...krrhhk...|....krhk....|.....kk.....|............|............',
    boskalp: '............|..kkk..kkk..|.khhhkkhhhk.|.khhhhhhhhk.|.khhhhhhhhk.|.khhhhhhhhk.|..khhhhhhk..|...khhhhk...|....khhk....|.....kk.....|............|............',
    but: '............|......kkk...|.....kbbbk..|....kbnbbbk.|....kbbbbbk.|....kbbbbBk.|....kbbbBk..|...kkkBBk...|..klkkkk....|.klwlk......|.kllk.......|..kk........',
    yarimbut: '............|......kkk...|.....kbbbk..|....kbnbbbk.|....kbbbhhk.|....kbbhhhk.|....kbhhhk..|...kkkhhk...|..khkkkk....|.khhhk......|.khhk.......|..kk........',
    bosbut: '............|......kkk...|.....khhhk..|....khhhhhk.|....khhhhhk.|....khhhhhk.|....khhhhk..|...kkkhhk...|..khkkkk....|.khhhk......|.khhk.......|..kk........',
    stick: '..........kk|.........kbk|........kbBk|.......kbBk.|......kbBk..|.....kbBk...|....kbBk....|...kbBk.....|..kbBk......|.kbBk.......|kbBk........|kkk.........',
    'mappet:npc_tool': '.......kkkk.|......kYyyYk|......kYkkYk|......kYyyYk|.....kbkYYk.|....kbBk.kk..|...kbBk......|..kbBk.......|.kbBk........|kbBk........|kBk.........|.k..........',
    name_tag: '............|......kkkk..|.....kNNNNk.|....kNNNkNNk|...kNNNkkkNk|..kNbbNNkNNk|.kNNbNbNNNk.|.kNNNbNNNk..|..kNNNNNk...|...kNNNk....|....kkk.....|............',
    torch: '............|.....kk.....|....kYYk....|....kywk....|....koyk....|....kbBk....|....kbBk....|....kbBk....|....kbBk....|....kbBk....|....kbBk....|....kkkk....',
    tripwire_hook: '............|...kkkkkk...|...kllllk...|...klkklk...|...klkklk...|...kgggdk...|....kbBk....|....kbBk....|....kbBkkk..|....kbbbBk..|....kbBkkk..|....kkkk....',
    red_flower: '....kkkk....|...krrrrk...|..krrpprrk..|..krrkkrRk..|..krrkkRRk..|...krRRRk...|....kkekk...|.....kek....|.kkk.kek.kkk|.keekkekkeek|..kkeeeeekk.|....kkkkk...', yellow_flower: 'red_flower:r=y,p=w,R=Y',
    lead: '....kkkkkk..|...knnnnnbk.|..knbkkkkbnk|..knk....knk|..kbk....kbk|..kbbkkkkbk.|...kbbbbbk..|....kkkbbk..|.....kkbBk..|...kkbbBk...|..kbbBkk....|..kkkk......',
    apple: '......kk....|.....kEEk...|.....kbk....|..kkkbkkkk..|.krrrrrrrrk.|krrprrrrrrRk|krpprrrrrrRk|krprrrrrrrRk|krrrrrrrrRRk|.krrrrrrRRk.|..kRRRRRRk..|...kkkkkk...',
    bread: '............|............|........kkk.|......kknnBk|.....knnNbBk|...kknNnbBk.|..knnNnbBBk.|.knNnnbBBk..|knNnnbBBk...|knnbbBBk....|kBBBBkk.....|.kkkk.......',
    cookie: '............|...kkkkkk...|..knnnnnnk..|.knnBnnnnnk.|knnnnnnnBnbk|knnnnBnnnnbk|knBnnnnnnnbk|knnnnnnBnbbk|.knnBnnnnbk.|..knnnnbbk..|...kkkkkk...|............',
    cake: '............|....r..r....|..kkkkkkkk..|.kwwwrwwwwk.|kwwrwwwwrwwk|kwwwwwwwwwwk|kNwwNNwNNwNk|kNNNNNNNNNNk|krrrrrrrrrrk|kNNNNNNNNNNk|.kkkkkkkkkk.|............',
    diamond: '............|...kkkkkk...|..kcwwcccCk.|.kcwwccccCCk|kcccccccccCk|kCcwccccCCCk|.kCcwcccCCk.|..kCccccCk..|...kCccCk...|....kCCk....|.....kk.....|............',
    emerald: '.....kk.....|....keek....|...kewwek...|..kewwecek..|..kewecEek..|..keeeeEek..|..keceeEEk..|..keeeEEEk..|...keeEEk...|....kEEk....|.....kk.....|............',
    iron_ingot: '............|............|.....kkkkkk.|...kklwwllgk|.kklwwlllggk|klwwlllggdgk|klllllggddgk|kgggggddggk.|kdlllgdgkk..|.kkkkkkk....|............|............',
    coal: '............|....kkkk....|..kkHddHkk..|.kHdHHHHHHk.|.kdHHhhHHhk.|kHHHhhhHHhhk|kHhhhHHhhhhk|khhHHHhhhhhk|.khhhhhhhhk.|..kkhhhhkk..|....kkkk....|............',
    sword: '.........kkk|........klwk|.......klwgk|......klwgk.|.....klwgk..|.kk.klwgk...|.kgklwgk....|..kggwgk....|..kkggk.....|.kbkkkgk....|kbBk..kk....|kkk.........',
    pickaxe: '...kkkkk....|..klllllkk..|...kkkgglk..|......kbglk.|.....kbBkgk.|....kbBk.klk|...kbBk..klk|..kbBk...kgk|.kbBk....kgk|kbBk......k.|kBk.........|.k..........',
    axe: '.....kkkk...|...kkwlgbkk.|..kwllggbBk.|.kwllggbBgk.|.kllggkbBgk.|.kllgkkbBkk.|.klgkkbBk...|.kkk.kbBk...|....kbBk....|...kbBk.....|..kbBk......|...kk.......',
    chestplate: '............|.kkk....kkk.|kwllkkkkllgk|kllllllllllk|klkllwllgkgk|kkkllwllgkkk|..kllwllgk..|..kllllggk..|..kglllgdk..|..kgglggdk..|..kddddddk..|...kkkkkk...',
    leggings: '............|..kkkkkkkk..|..kwllllgk..|..kllllggk..|..kllggggk..|..kllkkggk..|..kllkkggk..|..kllkkggk..|..kllkkgdk..|..klgkkgdk..|..kkkkkkkk..|............',
    boots: '............|............|..kkk..kkk..|..klk..kgk..|..klk..kgk..|..klk..kgk..|..klk..kgk..|.kllk..kggk.|kwllk..kggdk|kgggk..kdddk|kkkkk..kkkkk|............',
    book: '............|..kkkkkkkk..|.kOooooooOk.|.kOoyyyyoOk.|.kOooooooOk.|.kOooooooOk.|.kOooooooOk.|.kOooooooOk.|.kwllllllOk.|.kOwwwwwwk..|..kkkkkkk...|............',
    writable_book: '.........kk.|........kwlk|..kkkkkkwlk.|.kOooooklk..|.kOoyykwk...|.kOoookkoOk.|.kOooooooOk.|.kOooooooOk.|.kwllllllOk.|.kOwwwwwwk..|..kkkkkkk...|............',
    compass: '............|...kkkkkk...|..kggllggk..|.kgkkkkkkdk.|kgkHHHrHkkdk|klkHHrrHHkdk|klkHHwwHHkdk|kgkHwwHHHkdk|.kgkwHHHkdk.|..kddkkddk..|...kkkkkk...|............',
    clock: '............|...kkkkkk...|..kYyyyyYk..|.kYkkkkkkOk.|kYkuuyuuukOk|kykuuuyuuukO|kykuuuwuuukO|kYkeeeeeekOk|.kYkEEEEkOk.|..kOOkkOOk..|...kkkkkk...|............',
    redstone_torch: '............|....kkkk....|...krpprk...|...kprrRk...|...krrRRk...|....kbBk....|....kbBk....|....kbBk....|....kbBk....|....kbBk....|....kkkk....|............',
    arrow: '.........kkk|........klwk|.......kglk.|......kbkk..|.....kbk....|....kbk.....|...kbk......|.kkbk.......|kwlk........|klwkk.......|.kklk.......|...k........',
    chest: '............|.kkkkkkkkkk.|kboooooooobk|koooooooooOk|kbbbkkkkbbBk|kkkkkllkkkkk|kboookgkoobk|koooookoooOk|koooooooooOk|kbOOOOOOOObk|.kkkkkkkkkk.|............',
    ender_pearl: '............|...kkkkkk...|..kCCcCCEk..|.kCcccCCEEk.|kCcwcCCCEEEk|kCccCCEEEEhk|kCCCCEEEEhhk|kCCEEEEEhhhk|.kEEEEEhhhk.|..kEEhhhhk..|...kkkkkk...|............',
    cooked_beef: '............|......kkkk..|....kkbObbk.|...kbObbbbBk|..kbbbnbbBBk|.kbObnNnbBk.|kbbbbnnbBBk.|kbObbbbBBk..|kBbbbBBBk...|.kBBBBkk....|..kkkk......|............',
    golden_apple: 'apple:r=y,p=w,R=Y',
    gold_ingot: 'iron_ingot:l=y,g=Y,d=O',
    gold_nugget: '............|............|............|....kkk.....|...kyyYk....|..kywyYOk...|..kyyyYOk...|...kYYOk....|....kkk.....|............|............|............',
    iron_nugget: 'gold_nugget:y=l,Y=g,O=d',
    iron_sword: 'sword:', diamond_sword: 'sword:l=c,g=C', golden_sword: 'sword:l=y,g=Y', stone_sword: 'sword:l=g,w=l,g=d', wooden_sword: 'sword:l=n,w=N,g=b',
    iron_pickaxe: 'pickaxe:', diamond_pickaxe: 'pickaxe:l=c,g=C', golden_pickaxe: 'pickaxe:l=y,g=Y', stone_pickaxe: 'pickaxe:l=g,g=d', wooden_pickaxe: 'pickaxe:l=n,g=b',
    iron_axe: 'axe:', diamond_axe: 'axe:l=c,g=C', golden_axe: 'axe:l=y,g=Y', stone_axe: 'axe:l=g,g=d', wooden_axe: 'axe:l=n,g=b',
    iron_chestplate: 'chestplate:', diamond_chestplate: 'chestplate:l=c,g=C', golden_chestplate: 'chestplate:l=y,g=Y', leather_chestplate: 'chestplate:l=b,g=B,w=n,d=B',
    iron_leggings: 'leggings:', diamond_leggings: 'leggings:l=c,g=C', golden_leggings: 'leggings:l=y,g=Y', leather_leggings: 'leggings:l=b,g=B,w=n,d=B',
    iron_boots: 'boots:', diamond_boots: 'boots:l=c,g=C', golden_boots: 'boots:l=y,g=Y', leather_boots: 'boots:l=b,g=B,w=n,d=B',
    beef: 'cooked_beef:b=r,O=p,B=R,n=p,N=w', porkchop: 'cooked_beef:b=p,O=w,B=r,n=w,N=w', cooked_porkchop: 'cooked_beef:',
    written_book: 'writable_book:', enchanted_book: 'book:o=v,O=V',
    potion: '............|....kkkk....|....kbbk....|.....kk.....|....kllk....|...klvvlk...|..klvvvvlk..|.klvwvvvVlk.|.klvvvvVVlk.|..klvvVVlk..|...kkkkkk...|............',
    experience_bottle: 'potion:v=y,V=e', nether_star: '.....kk.....|.....kk.....|....kwwk....|....kwwk....|.kkkwwwwkkk.|kwwwwyywwwwk|.kkwwyywwkk.|...kwwwwk...|..kwwkkwwk..|..kwk..kwk..|...k....k...|............',
    feather: '.........kk.|.......kkwwk|......kwwwlk|.....kwwwlk.|....kwwwlk..|...kwwwlk...|...kwwlk....|...kwlkk....|..kgkk......|.kgk........|kgk.........|.k..........',
    redstone: '............|............|............|.....kk.....|....krrk....|...krprrk.k.|..krrrrRkkrk|.krrprrrRkk.|krrrrrrRRRk.|.kkRRRRkkk..|...kkkk.....|............',
    slime_ball: 'ender_pearl:C=e,c=w,E=E,h=E', snowball: 'ender_pearl:C=w,c=w,E=l,h=g',
    bucket: '............|............|.kkkkkkkkkk.|kgllllllllgk|kglHHHHHHlgk|.kglllllldk.|.kglwlllgdk.|..kgwllgdk..|..kglllgdk..|...kggddk...|....kkkk....|............',
    bow: '....kkkkk...|..kkbbbbk...|.kbbBkkkw...|.kbBk..w....|kbBk..w.....|kbk..w......|kbk.w.......|kbkw........|kbk.........|kbk.........|.kk.........|............',
    melon: '............|.........kk.|.......kkrEk|.....kkrrrEk|...kkrrkrrEk|..krrrrrrrEk|.krrkrrrkrEk|krrrrrrrrEk.|kEErrrrEEk..|.kkEEEEkk...|...kkkk.....|............',
    carrot: '.........kk.|.......kkEek|......kekeEk|......koekk.|.....kooOk..|....kooOk...|...kooOk....|..kooOk.....|.kooOk......|kooOk.......|kOkk........|.k..........',
    hopper: '............|kkkkkkkkkkkk|kgllllllllgk|kdhhhhhhhhdk|kddddddddddk|.kddddddddk.|..kkddddkk..|....kddk....|....kddk....|....kdddkk..|....kkkkkk..|............',
    lever: '.........kk.|........kbBk|.......kbBk.|......kbBk..|.....kbBk...|....kbBk....|...kbBk.....|.kkkkkkkkk..|kglgglgglgk.|kgdggdggdgk.|kdddddddddk.|.kkkkkkkkk..',
    ender_chest: 'chest:b=d,o=H,O=h,l=e,g=E', blaze_rod: 'stick:b=o,B=Y',
    anvil: '............|.kkkkkkkkkk.|.klllllllgk.|.kggggggggk.|..kkgggdkk..|....kgdk....|....kgdk....|...kkgdkk...|..kgggggdk..|.kggggggddk.|.kddddddddk.|.kkkkkkkkkk.',
    bone: '........kk..|.......kwwk.|.......kwwkk|.......kwwwk|......kwwwk.|.....kwwkk..|....kwwk....|..kkwwk.....|.kwwwk......|kwwwk.......|kkwwk.......|..kk........',
    brick: '............|............|........kk..|......kkRrk.|....kkRrrrk.|..kkRrrrrOk.|.kRrrrrrOOk.|.krrrrOOkk..|.kOrOOkk....|..kOkk......|...k........|............',
    chainmail_helmet: '............|............|..kkkkkkkk..|.klglglglgk.|.kglglglglk.|.klglglglgk.|.kglkkkklgk.|.klgk..kglk.|.kglk..klgk.|.kkkk..kkkk.|............|............',
    chest_minecart: '...kkkkkk...|...knbbbk...|...kbbbbk...|...kkllkk...|k..kbllbk..k|kk.kbbbbk.kk|kgkkkkkkkkgk|kggggggggggk|kdggggggggdk|.kddddddddk.|..kkk..kkk..|..klk..klk..',
    ender_eye: '............|....kkkk....|..kkeeEEkk..|..keeEEEEk..|.keeEkkEEEk.|.keEkyykEEk.|.kEEkyykEEk.|.kEEEkkEEEk.|..kEEEEEEk..|..kkEEEEkk..|....kkkk....|............',
    iron_boots: '............|............|.kkkk..kkkk.|.kllk..kllk.|.kwgk..kwgk.|.kwgk..kwgk.|.kllk..kllk.|kklgk..kglkk|kwlgk..kglwk|kgggk..kgggk|kkkkk..kkkkk|............',
    iron_door: '..kkkkkkkk..|..kllllllk..|..klkklkkk..|..klkklkkk..|..kllllllk..|..kllllllk..|..klllllyk..|..kllllllk..|..klgggglk..|..klgggglk..|..kllllllk..|..kkkkkkkk..',
    map: '............|.kkkkkkkkkk.|.kNNNNNNNNk.|.kNeeNNUUNk.|.kNeeeNNUNk.|.kNNeENNNNk.|.kNNNNNrNNk.|.kNUNNrNrNk.|.kNUUNNrNNk.|.kNNNNNNNnk.|.kkkkkkkkkk.|............',
    paper: '............|...kkkkkkk..|..kwwwwwwwk.|..kwggggwwk.|..kwwwwwwk..|..kwggggwk..|.kwwwwwwwk..|.kwgggwwk...|.kwwwwwwk...|.klwwwwwk...|..kkkkkk....|............',
    sugar: '............|............|.....kk.....|....kwwk....|...kwwwwk...|..kwwlwwlk..|..kwwwwwwk..|.kwlwwwwlwk.|.kwwwwlwwwk.|kwwlwwwwwllk|kkllllllllkk|..kkkkkkkk..',
    shears: '........kkk.|.......klwk.|......klwk..|.....klwkkk.|.kkkklwkwlk.|kggkklkwlk..|kgkkkkwlk...|kggggklk....|.kkkgdkk....|...kgdgk....|...kggdk....|....kkk.....',
    iron_helmet: '............|............|..kkkkkkkk..|.klllllllgk.|.kllllllggk.|.kllllllggk.|.kllkkkkggk.|.klgk..kggk.|.klgk..kggk.|.kkkk..kkkk.|............|............',
    leather: '............|..kk....kk..|.kbbkkkkbbk.|.kbbbbbbbbk.|..kbbbbbbk..|..kbbBbbbk..|..kbbbbBbk..|.kbbbbbbbbk.|.kbbbbbbBbk.|.kBBkkkkBBk.|..kk....kk..|............',
    shield: '............|.kkkkkkkkkk.|.kbbbggbbBk.|.kbbbggbbBk.|.kbbggggbBk.|.kbggwwggBk.|.kbbggggbBk.|.kbbbggbbBk.|.kkbbggbBkk.|..kkbggBkk..|...kkkkkk...|............',
    sign: '............|kkkkkkkkkkkk|knnnnnnnnnnk|knkkkknkkknk|knnnnnnnnnnk|knkknkkkkknk|kbbbbbbbbbbk|kkkkkkkkkkkk|.....kBk....|.....kBk....|.....kBk....|.....kkk....',
    spyglass: '............|.........kk.|........kcCk|.......kycCk|......knYkk.|.....kbnOk..|....kbbBk...|...kbbBk....|..kybBk.....|..kYYk......|...kk.......|............',
    bilinmeyen: '............|.kkkkkkkkkk.|.kHHHHHHHHk.|.kHHlllHHHk.|.kHHHHHlHHk.|.kHHHHlHHHk.|.kHHHlHHHHk.|.kHHHHHHHHk.|.kHHHlHHHHk.|.kHHHHHHHHk.|.kkkkkkkkkk.|............'
  };

  var ADLAR = {
    apple: 'Elma', bread: 'Ekmek', cookie: 'Kurabiye', cake: 'Kek', diamond: 'Elmas', emerald: 'Zümrüt', iron_ingot: 'Demir külçe',
    gold_ingot: 'Altın külçe', gold_nugget: 'Altın parçası', iron_nugget: 'Demir parçası', coal: 'Kömür', stick: 'Çubuk', torch: 'Meşale', paper: 'Kâğıt', bone: 'Kemik', shield: 'Kalkan', iron_helmet: 'Demir miğfer', leather: 'Deri', map: 'Harita', name_tag: 'İsim etiketi', 'mappet:npc_tool': 'NPC aracı', golden_apple: 'Altın elma',
    iron_sword: 'Demir kılıç', diamond_sword: 'Elmas kılıç', golden_sword: 'Altın kılıç', stone_sword: 'Taş kılıç', wooden_sword: 'Tahta kılıç',
    iron_pickaxe: 'Demir kazma', diamond_pickaxe: 'Elmas kazma', book: 'Kitap', writable_book: 'Kitap ve tüy', compass: 'Pusula', clock: 'Saat',
    iron_axe: 'Demir balta', diamond_axe: 'Elmas balta', golden_axe: 'Altın balta', stone_axe: 'Taş balta', wooden_axe: 'Tahta balta',
    iron_chestplate: 'Demir göğüslük', diamond_chestplate: 'Elmas göğüslük', leather_chestplate: 'Deri tunik', iron_leggings: 'Demir pantolon',
    diamond_leggings: 'Elmas pantolon', leather_leggings: 'Deri pantolon', iron_boots: 'Demir bot', diamond_boots: 'Elmas bot', leather_boots: 'Deri bot',
    arrow: 'Ok', ender_pearl: 'Ender incisi', cooked_beef: 'Biftek', beef: 'Çiğ et', chest: 'Sandık', redstone_torch: 'Kızıltaş meşalesi',
    potion: 'İksir', nether_star: 'Nether yıldızı', feather: 'Tüy', redstone: 'Kızıltaş', bucket: 'Kova', bow: 'Yay', melon: 'Karpuz', carrot: 'Havuç',
    sugar: 'Şeker', tripwire_hook: 'Kanca', hopper: 'Huni', lever: 'Şalter', ender_chest: 'Ender sandığı', blaze_rod: 'Alaz çubuğu', red_flower: 'Gelincik', yellow_flower: 'Karahindiba', lead: 'Tasma',
    stone: 'Taş', dirt: 'Toprak', grass: 'Çimen', cobblestone: 'Kırık taş', planks: 'Tahta', log: 'Odun', glass: 'Cam', gold_block: 'Altın bloğu',
    diamond_block: 'Elmas bloğu', iron_block: 'Demir bloğu', emerald_block: 'Zümrüt bloğu', tnt: 'TNT', wool: 'Yün', sand: 'Kum', obsidian: 'Obsidyen'
  };

  function tuval(g, y) { var t = document.createElement('canvas'); t.width = g; t.height = y; return t; }

  function harita(ad) {
    var s = SIMGE[ad];
    if (!s) return null;
    var m = /^([a-z_]+):(.*)$/.exec(s);
    if (!m) return { satirlar: s.split('|'), renk: RENK };
    var ana = harita(m[1]), renk = Object.assign({}, ana.renk);
    m[2].split(',').forEach(function (c) { if (c) renk[c[0]] = RENK[c[2]]; });
    return { satirlar: ana.satirlar, renk: renk };
  }

  var kasa = {};
  /** Simgenin PNG adresi. Blok kimlikleri için küp çizilir. */
  function simge(ad) {
    if (kasa[ad]) return kasa[ad];
    var h = harita(ad), t;
    if (!h && DOKU[ad]) t = kup(ad, 8, 4, 9, 2);
    else {
      h = h || harita('bilinmeyen');
      t = tuval(12, 12);
      var c = t.getContext('2d');
      h.satirlar.forEach(function (s, y) {
        for (var x = 0; x < 12; x++) if (s[x] && s[x] !== '.') { c.fillStyle = h.renk[s[x]]; c.fillRect(x, y, 1, 1); }
      });
    }
    return (kasa[ad] = t.toDataURL());
  }

  // ---- Blok dokuları: 8x8, tohumlu gürültü ----

  function rasgele(tohum) { var s = tohum >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function tohumla(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

  function gurultu(renkler, ek) {
    return function (c, r) {
      for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) { c.fillStyle = renkler[Math.floor(r() * renkler.length)]; c.fillRect(x, y, 1, 1); }
      if (ek) ek(c, r);
    };
  }
  function noktalar(renk, n) { return function (c, r) { c.fillStyle = renk; for (var i = 0; i < n; i++) { var x = 1 + Math.floor(r() * 5), y = 1 + Math.floor(r() * 6); c.fillRect(x, y, 2, 1); } }; }
  function cerceve(acik, koyu) { return function (c) { c.fillStyle = acik; c.fillRect(0, 0, 8, 1); c.fillRect(0, 0, 1, 8); c.fillStyle = koyu; c.fillRect(0, 7, 8, 1); c.fillRect(7, 0, 1, 8); }; }
  function ayni(f) { return { ust: f, yan: f }; }

  var TAS = ['#8a8a86', '#7f7f7b', '#949490'], TOPRAK = ['#8a6141', '#7a5437', '#96694a'], CIMEN = ['#6fae45', '#67a53f', '#78b84d', '#63a03c'];
  var DOKU = {
    grass: { ust: gurultu(CIMEN), yan: gurultu(TOPRAK, function (c, r) { for (var x = 0; x < 8; x++) { c.fillStyle = CIMEN[x % 4]; c.fillRect(x, 0, 1, 2 + Math.floor(r() * 2)); } }) },
    dirt: ayni(gurultu(TOPRAK)), stone: ayni(gurultu(TAS)), bedrock: ayni(gurultu(['#3a3a38', '#555552', '#222220'])),
    cobblestone: ayni(gurultu(['#7d7d79', '#6a6a66', '#949490', '#5c5c58'])), sand: ayni(gurultu(['#e2d5a0', '#d9cb93', '#eadfb0'])),
    gravel: ayni(gurultu(['#857f7c', '#6e6865', '#9b9592'])), obsidian: ayni(gurultu(['#1d1530', '#2a1f45', '#130d20'])),
    log: { ust: gurultu(['#b8945a', '#a88650'], cerceve('#6b4f2c', '#6b4f2c')), yan: gurultu(['#6b4f2c', '#5b4325', '#765831']) },
    leaves: ayni(gurultu(['#3f7f2b', '#356f24', '#4b9033', '#2b5e1c'])),
    planks: ayni(gurultu(['#b08a52', '#a9834c', '#b8925a'], function (c) { c.fillStyle = '#7d5f35'; c.fillRect(0, 3, 8, 1); c.fillRect(0, 7, 8, 1); c.fillRect(5, 0, 1, 3); c.fillRect(2, 4, 1, 3); })),
    glass: ayni(function (c) { c.fillStyle = 'rgba(200,235,240,.35)'; c.fillRect(0, 0, 8, 8); cerceve('#e8fbff', '#b4dbe2')(c); c.fillStyle = '#ffffff'; c.fillRect(2, 2, 1, 2); c.fillRect(3, 1, 1, 1); }),
    gold_block: ayni(gurultu(['#f7d44a', '#ffe063', '#f0c93b'], cerceve('#fff3a6', '#c8921c'))),
    diamond_block: ayni(gurultu(['#66dcd8', '#7becea', '#57cfca'], cerceve('#c9fffd', '#2f9e9b'))),
    iron_block: ayni(gurultu(['#dcdcd8', '#e6e6e2'], cerceve('#ffffff', '#a4a4a0'))),
    emerald_block: ayni(gurultu(['#3fcf62', '#52dc74'], cerceve('#a8ffbe', '#1d8a3b'))),
    redstone_block: ayni(gurultu(['#c0200f', '#d42a17', '#a81a0b'], cerceve('#ff6a55', '#70120a'))),
    lapis_block: ayni(gurultu(['#2348a8', '#2c56c0', '#1c3b8e'])),
    coal_block: ayni(gurultu(['#1c1c1a', '#262624', '#141412'])),
    gold_ore: ayni(gurultu(TAS, noktalar('#fcd84f', 5))), iron_ore: ayni(gurultu(TAS, noktalar('#d8a583', 5))), coal_ore: ayni(gurultu(TAS, noktalar('#2a2a28', 5))),
    diamond_ore: ayni(gurultu(TAS, noktalar('#5decf0', 5))), redstone_ore: ayni(gurultu(TAS, noktalar('#e0200f', 5))), emerald_ore: ayni(gurultu(TAS, noktalar('#2fd35f', 4))),
    tnt: { ust: gurultu(['#c9c4b4', '#bdb8a8'], function (c) { c.fillStyle = '#4a4a44'; c.fillRect(3, 3, 2, 2); }), yan: gurultu(['#d3321f', '#c22c1a'], function (c) { c.fillStyle = '#e8e6da'; c.fillRect(0, 3, 8, 3); c.fillStyle = '#2a2a26'; c.fillRect(1, 4, 1, 1); c.fillRect(3, 4, 2, 1); c.fillRect(6, 4, 1, 1); }) },
    wool: ayni(gurultu(['#e9ebe9', '#dfe2e0', '#f2f4f2'])), brick_block: ayni(gurultu(['#97503f', '#8c4938'], function (c) { c.fillStyle = '#b9aaa0'; [1, 3, 5, 7].forEach(function (y) { c.fillRect(0, y, 8, 1); }); c.fillRect(3, 0, 1, 1); c.fillRect(6, 2, 1, 1); c.fillRect(3, 4, 1, 1); c.fillRect(6, 6, 1, 1); })),
    stonebrick: ayni(gurultu(TAS, function (c) { c.fillStyle = '#5a5a56'; c.fillRect(0, 3, 8, 1); c.fillRect(0, 7, 8, 1); c.fillRect(3, 0, 1, 3); c.fillRect(6, 4, 1, 3); })),
    glowstone: ayni(gurultu(['#f7d98a', '#c08a42', '#ffe9ad', '#dba95a'])), sea_lantern: ayni(gurultu(['#cfe8e0', '#e6f7f1', '#b7d8ce'])),
    ice: ayni(gurultu(['#8fb6f5', '#9cc0fa', '#84abec'])), packed_ice: ayni(gurultu(['#8fb6f5', '#9cc0fa'])), snow: ayni(gurultu(['#f4fbfb', '#ffffff', '#e8f3f4'])),
    water: ayni(gurultu(['#3868d8', '#4274e2', '#3260cc'])), lava: ayni(gurultu(['#e8641a', '#f7952b', '#d1470f', '#ffb83f'])),
    netherrack: ayni(gurultu(['#6f3230', '#5e2826', '#803d3a'])), soul_sand: ayni(gurultu(['#54402f', '#463426', '#614b39'])),
    crafting_table: { ust: gurultu(['#b08a52', '#a9834c'], function (c) { cerceve('#5f4526', '#5f4526')(c); c.fillStyle = '#5f4526'; c.fillRect(3, 1, 1, 6); c.fillRect(1, 4, 6, 1); }), yan: gurultu(['#a9834c', '#9c7843'], function (c) { cerceve('#5f4526', '#5f4526')(c); c.fillStyle = '#c9c9c4'; c.fillRect(2, 3, 1, 3); c.fillRect(5, 2, 1, 3); }) },
    chest: ayni(gurultu(['#a8742c', '#9c6a26', '#b37e34'], function (c) { cerceve('#4e3210', '#4e3210')(c); c.fillStyle = '#4e3210'; c.fillRect(0, 3, 8, 1); c.fillStyle = '#d8d8d0'; c.fillRect(3, 3, 2, 2); })),
    bookshelf: { ust: null, yan: gurultu(['#8c3b2e', '#3d5ea8', '#4f8a3c', '#a8742c'], function (c) { c.fillStyle = '#b08a52'; c.fillRect(0, 0, 8, 1); c.fillRect(0, 4, 8, 1); }) },
    pumpkin: ayni(gurultu(['#d9801c', '#cc7415', '#e48c26'])), lit_pumpkin: ayni(gurultu(['#d9801c', '#cc7415'], function (c) { c.fillStyle = '#ffe763'; c.fillRect(1, 2, 2, 2); c.fillRect(5, 2, 2, 2); c.fillRect(2, 5, 4, 1); })),
    melon_block: ayni(gurultu(['#7d9a2b', '#6b8a22', '#95ad3c'])), hay_block: ayni(gurultu(['#c9a227', '#b8921d', '#dab437'])), slime: ayni(gurultu(['#7ec96c', '#8cd67a'])),
    sponge: ayni(gurultu(['#c9c541', '#b3af32', '#d8d456'])), quartz_block: ayni(gurultu(['#ece8e2', '#f5f2ed'])), command_block: ayni(gurultu(['#b5815f', '#a87654'], function (c) { c.fillStyle = '#e8d9cf'; c.fillRect(2, 2, 4, 4); c.fillStyle = '#5a9a50'; c.fillRect(3, 3, 2, 2); })),
    beacon: ayni(gurultu(['#7ff0e8', '#a8fff8'], cerceve('#ffffff', '#4fb8b0'))), magma: ayni(gurultu(['#8a3410', '#c4561a', '#5a200a'])), concrete: ayni(gurultu(['#cfd5d6', '#c8cecf'])),
    end_stone: ayni(gurultu(['#dcdfa4', '#e6e9b2', '#d2d598'])), purpur_block: ayni(gurultu(['#a67aa6', '#b388b3'])), nether_brick: ayni(gurultu(['#2f171b', '#3a1d22'])),
    sandstone: ayni(gurultu(['#dccf9a', '#d2c48e'])), hardened_clay: ayni(gurultu(['#97593f', '#8f543b'])), clay: ayni(gurultu(['#9ea4b0', '#969ca8'])), noteblock: ayni(gurultu(['#6e4630', '#623d29'])), redstone_lamp: ayni(gurultu(['#7a4a26', '#5b3417', '#96602f']))
  };
  DOKU.bookshelf.ust = DOKU.planks.ust;
  DOKU.genel = ayni(gurultu(['#8f7fa8', '#9a8bb3', '#8475a0'], cerceve('#c2b6d6', '#5e5078')));

  var dokular = {};
  function doku(id, yuz, tur) {
    var k = id + yuz + (tur || 0);
    if (dokular[k]) return dokular[k];
    var t = tuval(8, 8), c = t.getContext('2d'), r = rasgele(tohumla(k));
    (DOKU[id] || DOKU.genel)[yuz](c, r);
    if (id === 'grass' && yuz === 'ust' && tur >= 5) {
      // Çiçekli ve otlu çimen
      c.fillStyle = tur === 5 ? '#ffe763' : tur === 6 ? '#f25a5a' : '#4d8a2c';
      if (tur < 7) { c.fillRect(3, 3, 2, 1); c.fillRect(6, 6, 1, 1); } else { c.fillRect(2, 2, 1, 2); c.fillRect(5, 4, 1, 2); c.fillRect(4, 1, 1, 1); }
    }
    return (dokular[k] = t);
  }

  /** Eşölçülü (izometrik) küp: g yarım genişlik, u yarım derinlik, b yükseklik, o ekran oranı. */
  function kup(id, g, u, b, o, tur) {
    var t = tuval(Math.ceil(g * 2 * o), Math.ceil((u * 2 + b) * o)), c = t.getContext('2d');
    c.imageSmoothingEnabled = false;
    function yuz(d, m, golge) {
      c.setTransform(m[0] * o / 8, m[1] * o / 8, m[2] * o / 8, m[3] * o / 8, m[4] * o, m[5] * o);
      c.drawImage(d, 0, 0);
      if (golge) { c.fillStyle = 'rgba(12,10,30,' + golge + ')'; c.fillRect(0, 0, 8, 8); }
    }
    yuz(doku(id, 'ust', tur), [g, u, -g, u, g, 0], 0);
    yuz(doku(id, 'yan', 1), [g, u, 0, b, 0, u], 0.16);
    yuz(doku(id, 'yan', 2), [g, -u, 0, b, g, u * 2], 0.36);
    return t;
  }

  /** Bloğun yan yüzü, 8x8 PNG adresi (sayfa zemini için). */
  function zemin(id) { return doku(id, 'yan', 1).toDataURL(); }

  var VARLIK_ADI = { zombie: 'Zombi', skeleton: 'İskelet', creeper: 'Creeper', spider: 'Örümcek', cow: 'İnek', pig: 'Domuz', sheep: 'Koyun', chicken: 'Tavuk', villager: 'Köylü' };
  window.BootSimge = { varlikAdi: function (id) { return VARLIK_ADI[id] || id; }, simge: simge, piksel: harita, kup: kup, zemin: zemin, ad: function (id) { return ADLAR[id] || id.replace(/_/g, ' '); }, rasgele: rasgele, tohumla: tohumla };
})();
