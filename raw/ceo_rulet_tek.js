// Ten entertainment-only machines. ES5 Nashorn, no Java interop.
// Use registered chips from fisVerSlot etc. recover resumes pending rewards after login.
// No cash, teleport, damage, bans or world modification.
var SCRIPT_ID="ceo_rulet_tek.js";
var POSTER_URL="https://ornek.com/ceo-poster.jpg";
var ODULLER = [
    { kisa: "§6§lCEO", ad: "§6§lCEO POSTERI", renk: 0xffe4ae39, agirlik: 14, ozel: "ceo",
      ses: "minecraft:ui.toast.challenge_complete", mesaj: "§eEFSANEVI! Athena CEO posteri senin." },
    { kisa: "§bKaybolma", ad: "§b§lKAYBOLMA ESYASI", renk: 0xffd32ce6, agirlik: 14, ozel: "kaybolma",
      ses: "minecraft:entity.endermen.teleport", mesaj: "§7Simdi gordun, simdi gormedin..." },
    { kisa: "§6Terlik", ad: "§6§lBARIS TERLIGI", renk: 0xff8847ff, agirlik: 10,
      nbt: '{id:"minecraft:leather_boots",Count:1b,tag:{display:{Name:"§6§lBarış Terliği",Lore:["§7Fırlatınca annen gelir","§8Hız +%5"],color:16744448},ench:[{id:2s,lvl:4s}],AttributeModifiers:[{AttributeName:"generic.movementSpeed",Name:"terlik",Amount:0.05,Operation:1,UUIDLeast:7001L,UUIDMost:7001L,Slot:"feet"}]}}',
      ses: "minecraft:entity.player.attack.knockback", mesaj: "§6Annenin terliği artık senin. Dikkatli kullan." },
    { kisa: "§bBalık", ad: "§b§lTOKAT BALIGI", renk: 0xffeb4b4b, agirlik: 8,
      nbt: '{id:"minecraft:fish",Count:1b,tag:{display:{Name:"§b§lTokat Balığı",Lore:["§7Şaplak!","§8Geri İtme X"]},ench:[{id:19s,lvl:10s}]}}',
      ses: "minecraft:entity.guardian.flop", mesaj: "§bŞAPLAK! Vurduğun uçar." },
    { kisa: "§cKaşık", ad: "§c§lANNENIN TAHTA KASIGI", renk: 0xffeb4b4b, agirlik: 8,
      nbt: '{id:"minecraft:wooden_sword",Count:1b,tag:{Unbreakable:1b,display:{Name:"§c§lAnnenin Tahta Kaşığı",Lore:["§7Kırılmaz. Asla.","§8Keskinlik V, Geri İtme III"]},ench:[{id:16s,lvl:5s},{id:19s,lvl:3s}]}}',
      ses: "minecraft:entity.zombie.attack_door_wood", mesaj: "§cBu kaşık kırılmaz. Çocukluğun gibi." },
    { kisa: "§9Pepsi", ad: "§9§lPEPSI", renk: 0xff4b69ff, agirlik: 10,
      nbt: '{id:"mappet:custom_item",Count:1b,tag:{display:{Name:"§9§lPEPSI",Lore:["§7Kola yoktu, Pepsi olur mu?","§8Athena Ruleti"]},ScriptedItem:{DisplayMorph:{Thickness:1b,Lighting:0b,Texture:"https://i.hizliresim.com/hfli1umo.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b},UseInventoryMorph:1b,InventoryMorph:{Lighting:0b,Pose:{P:[0.0f,0.5f,0.0f],S:[1.25f,1.0f,1.0f]},Texture:"https://i.hizliresim.com/hfli1umo.png",Shaded:0b,Name:"blockbuster.image",ForcedSettings:0b},FirstPersonTransform:{P:[0.09375f,0.6875f,0.0f],R:[-9.0f,-21.0f,0.0f],S:[0.5f,0.5f,0.95f]},ItemTransform:{P:[0.0f,0.5f,0.0f],R:[-90.00001f,211.0f,90.0f],S:[0.5f,0.5f,2.05f]}}},Damage:0s}',
      ses: "minecraft:entity.generic.drink", mesaj: "§9Kola yoktu. Pepsi olur mu?" },
    { kisa: "§eTavuk", ad: "§e§lALTIN TAVUK", renk: 0xff4b69ff, agirlik: 10,
      nbt: '{id:"minecraft:cooked_chicken",Count:16b,tag:{display:{Name:"§e§lAltın Tavuk",Lore:["§7Winner winner chicken dinner"]},ench:[{id:34s,lvl:1s}]}}',
      ses: "minecraft:entity.chicken.ambient", mesaj: "§eWinner winner chicken dinner!" },
    { kisa: "§fÇorap", ad: "§f§lTEK CORAP", renk: 0xff4b69ff, agirlik: 9,
      nbt: '{id:"minecraft:string",Count:1b,tag:{display:{Name:"§fTek Çorap",Lore:["§7Diğer teki çamaşır makinesinde","§7kayboldu. Aramaya devam."]},ench:[{id:34s,lvl:1s}]}}',
      ses: "minecraft:entity.villager.no", mesaj: "§fTek çorap. Diğer teki kayıp. Klasik." },
    { kisa: "§8Hiçlik", ad: "§8§lHICLIK", renk: 0xff4b69ff, agirlik: 9,
      nbt: '{id:"minecraft:paper",Count:1b,tag:{display:{Name:"§8Hiçlik",Lore:["§7Tebrikler! Hiçbir şey kazandın.","§8Saklamaya değer."]}}}',
      ses: "minecraft:block.note.bass", mesaj: "§8Tebrikler, hiçbir şey kazandın!" },
    { kisa: "§aHavuç", ad: "§a§lUCAN HAVUC", renk: 0xff8847ff, agirlik: 8,
      nbt: '{id:"minecraft:carrot_on_a_stick",Count:1b,tag:{Unbreakable:1b,display:{Name:"§a§lUçan Havuç",Lore:["§7Domuz binicileri için","§7lüks model"]},ench:[{id:34s,lvl:3s}]}}',
      ses: "minecraft:entity.pig.ambient", mesaj: "§aDomuzlar artık seni takip ediyor." },
    { kisa: "§6§lFİŞ", ad: "§6§lSLOT FISI", renk: 0xffe4ae39, agirlik: 9, ozel: "fis",
      ses: "minecraft:entity.experience_orb.pickup", mesaj: "§eBir cevirme daha! Sag tikla kullan." },
    { kisa: "§6Elma", ad: "§6§lRULET ELMASI", renk: 0xffd32ce6, agirlik: 6,
      nbt: '{id:"minecraft:golden_apple",Count:2b,tag:{display:{Name:"§6§lRulet Elması",Lore:["§7Isır, güçlen"]}}}',
      ses: "minecraft:entity.player.burp", mesaj: "§6Iki altin elma! Rulet cok comert bugun." },
    { kisa: "§bElmas", ad: "§b§lGERCEK ELMAS", renk: 0xffd32ce6, agirlik: 5,
      nbt: '{id:"minecraft:diamond",Count:3b,tag:{display:{Name:"§b§lGerçek Elmas",Lore:["§7Şaka değil, gerçek!"]}}}',
      ses: "minecraft:block.note.chime", mesaj: "§bBu sefer gercekten elmas. Sasirdin mi?" },
    { kisa: "§eTotem", ad: "§e§lIKINCI SANS", renk: 0xffeb4b4b, agirlik: 2,
      nbt: '{id:"minecraft:totem_of_undying",Count:1b,tag:{display:{Name:"§e§lİkinci Şans",Lore:["§7Bir kere ölmezsin"]}}}',
      ses: "minecraft:item.totem.use", mesaj: "§eEFSANE! Olumsuzluk totemi senin." },
    { kisa: "§bKılıç?", ad: "§b§lELMAS KILIC", renk: 0xff8847ff, agirlik: 8,
      nbt: '{id:"minecraft:wooden_sword",Count:1b,tag:{display:{Name:"§b§lElmas Kılıç",Lore:["§7Güven bana, elmas.","§8(değil)"]}}}',
      ses: "minecraft:entity.villager.ambient", mesaj: "§bElmas kilic! ...tahtadan ama olsun." },
    { kisa: "§6Patates", ad: "§6§lPATATES KRAL", renk: 0xff4b69ff, agirlik: 9,
      nbt: '{id:"minecraft:baked_potato",Count:32b,tag:{display:{Name:"§6§lPatates Kral",Lore:["§7Patatesin kralı, kralın patatesi"]}}}',
      ses: "minecraft:entity.generic.eat", mesaj: "§632 patates. Krallik seni bekliyor." },
    { kisa: "§dDeğnek", ad: "§d§lSIHIRLI DEGNEK", renk: 0xffd32ce6, agirlik: 6,
      nbt: '{id:"minecraft:stick",Count:1b,tag:{display:{Name:"§d§lSihirli Değnek",Lore:["§7Abrakadabra... tokat!"]},ench:[{id:19s,lvl:2s},{id:20s,lvl:1s}]}}',
      ses: "minecraft:entity.illusion_illager.cast_spell", mesaj: "§dAbrakadabra! Vurdugun yanar ve ucar." },
    { kisa: "§cKalp", ad: "§c§lKIRIK KALP", renk: 0xff4b69ff, agirlik: 8,
      nbt: '{id:"minecraft:redstone",Count:1b,tag:{display:{Name:"§c§lKırık Kalp",Lore:["§7Rulet seni üzdü"]}}}',
      ses: "minecraft:entity.villager.no", mesaj: "§cRulet kalbini kirdi. Bir daha dene." },
    { kisa: "§cHalı", ad: "§c§lUCAN HALI", renk: 0xff8847ff, agirlik: 7,
      nbt: '{id:"minecraft:carpet",Count:1b,Damage:14s,tag:{display:{Name:"§c§lUçan Halı",Lore:["§7Uçmuyor. Ama güzel."]}}}',
      ses: "minecraft:entity.bat.takeoff", mesaj: "§cUcan hali! ...ucmuyor ama desen guzel." },
    { kisa: "§6Kurabiye", ad: "§6§lKURABIYE CANAVARI", renk: 0xff4b69ff, agirlik: 8,
      nbt: '{id:"minecraft:cookie",Count:64b,tag:{display:{Name:"§6§lKurabiye Canavarı",Lore:["§7Om nom nom"]}}}',
      ses: "minecraft:entity.generic.eat", mesaj: "§664 kurabiye. Om nom nom!" },
    { kisa: "§fÇorba", ad: "§f§lANNEMIN CORBASI", renk: 0xff8847ff, agirlik: 6,
      nbt: '{id:"minecraft:mushroom_stew",Count:1b,tag:{display:{Name:"§f§lAnnemin Çorbası",Lore:["§7İç, büyü"]},ench:[{id:34s,lvl:1s}]}}',
      ses: "minecraft:entity.generic.drink", mesaj: "§fAnnenin corbasi. Ic, buyu." }
];

// Gonderdigin NBT (dis kabuk dahil; asagida Stack kismi alinir).
var POSTER_NBT = '{Transform:"",Name:"item",ForcedSettings:0b,Stack:{id:"mappet:custom_block",Count:1b,tag:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}},Damage:0s}}';

// Kaybolma esyasi (verdigin NBT).
var KAYBOLMA_NBT = '{id:"mappet:custom_block",Count:2b,tag:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}},Damage:0s}';

// SLOT FISI (senin esyan): sag tik -> main() -> 1 fis silinir -> rulet.
var FIS_NBT = '{id:"mappet:custom_item",Count:1b,tag:{display:{Lore:["§c§lKullanmak İçin Sağ Tıkla§r§r"],Name:"§e§lBarış Slot Fişi§r§r"},ScriptedItem:{OnUseTick:{Blocks:[]},FirstPersonTransform:{P:[0.0625f,-0.03125f,0.0f]},BreakBlock:{Blocks:[]},HitBlock:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},PickedUp:0b,StartedHolding:{Blocks:[]},DisplayMorph:{Thickness:1b,Pose:{P:[0.0f,0.78125f,0.03125f],S:[0.25f,0.25f,0.25f]},Texture:"https://ornek.com/slot-chip2.png",Name:"blockbuster.image",ForcedSettings:0b},InteractWithAir:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},UseInventoryMorph:1b,InteractWithBlock:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},Toss:{Blocks:[]},ShieldReflect:{Blocks:[]},InventoryMorph:{Pose:{P:[0.0f,0.46875f,0.0f]},Shadow:0b,Texture:"https://ornek.com/slot-chip2.png",Name:"blockbuster.image",ForcedSettings:0b},Pickup:{Blocks:[]},InteractWithEntity:{Blocks:[{Script:"ceo_rulet_tek.js",Function:"",Type:"script",CustomData:"",Frequency:1,Inline:0b,Code:""}]},AttackEntity:{Blocks:[]},OnHolderTick:{Blocks:[]},StoppedHolding:{Blocks:[]},UseStart:{Blocks:[]},UseStop:{Blocks:[]},ItemTransform:{P:[0.0625f,0.0f,-0.5625f],R:[63.0f,-38.0f,-46.0f]},FinishedUsing:{Blocks:[]},FirstPickup:{Blocks:[]},ShieldBlock:{Blocks:[]},PlaceBlock:{Blocks:[]}}},Damage:0s}';


// Persistent records are fail-closed. Registry binds every ID to one machine.
var MACHINES = ['slot','rulet','zar','yazi','plinko','at','balik','kasa','cark','roket'];
var TITLES = ['Kayan Terlikler','CEO Ruleti','Zar Bakanligi','Yazi mi Tura mi?','Patates Plinko','Terlik Hipodromu','Corap Avcisi','CEO Kasasi','Kader Carki','Tavuk Uzay Ajansi'];
var JOKES = ['Terlikler bagaj bandinda!','CEO yonetim kurulunu ceviriyor.','Zarlar da mesaiye kaldi.','Para degil, sadece animasyon!','Patates yercekimine teslim.','Atlar kahve molasina kosuyor.','Denizden yine tek corap cikti!','Kilit sifresi: patates123','IK departmani kaderini ceviriyor.','Tavuk kalkisa hazir. Oyuncu yerde kalir!'];
function player(c) {
    var p=null;
    try{p=c.getSubject();if(p&&p.isPlayer())return p;}catch(e){}
    try{p=c.getPlayer();if(p&&p.isPlayer())return p;}catch(e2){}
    return null;
}
function now() { return new Date().getTime(); }
function nextID(c) {
    var s=c.getServer().getStates(), n=s.getNumber('h10_serial')+1;
    s.setNumber('h10_serial',n);
    return now().toString(36)+'_'+n.toString(36);
}
function chip(c,m) {
    var id=nextID(c), text=FIS_NBT;
    text=text.replace(/HitBlock:\{Blocks:\[\{[^}]*\}\]\}/,'HitBlock:{Blocks:[]}');
    text=text.replace(/Function:""/g,'Function:"'+m+'"');
    text=text.replace('tag:{','tag:{FisID:"'+id+'",Machine:"'+m+'",AthenaFis:"h10",');
    text=text.replace('Barış Slot Fişi','Athena '+m+' Fişi');
    var item=mappet.createItemNBT(text);
    c.getServer().getStates().setString('h10_chip_'+id,m);
    return item;
}
function grant(c,m) { var p=player(c); if(p) p.giveItem(chip(c,m),true,true); }
function fisEsyasi(c) { return chip(c,'slot'); }
function fisVer(c) { grant(c,'slot'); }
function main(c) { fis(c); }
function fis(c) {
    var p=player(c); if(!p)return;
    var st=p.getMainItem();
    if(!st || st.isEmpty() || !st.hasData())return;
    var m=String(st.getData().getString('Machine'));
    if(MACHINES.indexOf(m)>=0) play(c,m);
}
function rastgeleOdul() {
    var sum=0,i; for(i=0;i<ODULLER.length;i++)sum+=ODULLER[i].agirlik;
    var r=Math.random()*sum;
    for(i=0;i<ODULLER.length;i++){r-=ODULLER[i].agirlik;if(r<=0)return ODULLER[i];}
    return ODULLER[ODULLER.length-1];
}
function odulEsyasi(o,c) {
    if(o.ozel==='fis')return chip(c,'slot');
    if(o.ozel==='ceo')return mappet.createItem(mappet.createCompound(POSTER_NBT).getCompound('Stack'));
    return mappet.createItemNBT(o.ozel==='kaybolma'?KAYBOLMA_NBT:o.nbt);
}
function load(p) {
    var text=String(p.getStates().getString('h10_pending'));
    if(!text)return null;
    try{return JSON.parse(text);}catch(e){throw new Error('Bozuk bekleyen sonuc: yetkili kontrolu gerekli.');}
}
function save(p,r) {p.getStates().setString('h10_pending',JSON.stringify(r));}
function sound(p,id,pitch) {
    try{var q=p.getPosition();p.getWorld().playSound(id,q.x,q.y,q.z,0.5,pitch);}catch(e){}
}
function owned(p,r) {
    var u=p.getUIContext();
    return u && u.get('h10_owner_'+r.id) ? u : null;
}
// Before giveItem, persist 'delivering': API exceptions are ambiguous, never retry blindly.
function deliver(c,p,r) {
    if(r.status!=='pending')return;
    var reward=odulEsyasi(ODULLER[r.prize],c);
    r.status='delivering';save(p,r);
    try {p.giveItem(reward,true,true);}
    catch(e){r.status='quarantine';save(p,r);p.send('§cOdul teslim durumu belirsiz. Yetkili kontrolu gerekli: '+r.id);return;}
    r.status='done';save(p,r);
    var o=ODULLER[r.prize];
    p.send(o.ad+' §7» '+o.mesaj);
    sound(p,o.ses,1);
    if(o.ozel==='ceo')p.send('§6CEO posteri senin! Tanisma dugmesi ekranda. Hayir dersen kimse ucmuyor.');
}
function recover(c) {
    var p=player(c);if(!p)return;
    var r=load(p);if(!r)return;
    if(r.status==='quarantine'||r.status==='delivering') {p.send('§cOdul teslim kaydi inceleme bekliyor: '+r.id);return;}
    if(r.status==='pending')deliver(c,p,r);
}
function play(c,m) {
    var p=player(c);if(!p)return;
    var old=load(p);
    if(old && old.status!=='done') {p.send('§eOnce bekleyen sonucu recover ile teslim al.');return;}
    // Never replace another screen. Check inventory before any mutation.
    if(p.getUIContext())return;
    if(p.getStates().getNumber('h10_cooldown')>now())return;
    var item=p.getMainItem();
    if(!item || item.isEmpty() || item.getCount()!==1 || !item.hasData())return;
    var d=item.getData(),id=String(d.getString('FisID')),bound=String(d.getString('Machine'));
    var registry=c.getServer().getStates();
    if(!id || bound!==m || String(registry.getString('h10_chip_'+id))!==m)return;
    var o=rastgeleOdul();
    var r={id:id,machine:m,prize:ODULLER.indexOf(o),status:'pending',started:now()};
    // Registry is burned before consumption/UI: duplicate event and separate clones fail closed.
    registry.setString('h10_chip_'+id,'used:'+m);
    save(p,r);
    p.getStates().setNumber('h10_cooldown',now()+1500);
    item.setCount(0);p.setMainItem(item);
    try {openGame(c,p,r);}catch(e){p.send('§eAnimasyon acilamadi; kayitli sonuc teslim ediliyor.');deliver(c,p,r);}
}
// Animation state is independent of reward delivery. No scheduled effect can outlive its UI token.
var GOLD=0xffe4ae39, WHITE=0xffffffff, BLUE=0xff57c9ef, DARK=0xff10131d;
function text(g,t,x,y,color) {g.text(t,Math.round(x),Math.round(y),color||WHITE,0.5,0.5);}
function box(g,x,y,w,h,color){g.rect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)),color);}
function ease(p){return 1-Math.pow(1-Math.max(0,Math.min(1,p)),4);}
function panel(g,x,y,w,h,color){box(g,x,y,w,h,color||GOLD);g.gradient(x+2,y+2,w-4,h-4,0xff10131d,0xff30354b,false);}
function card(g,o,x,y,w,h){
    panel(g,x,y,w,h,o.renk);
    if(o.ozel==='ceo'){box(g,x+2,y+2,w-4,h-4,0xff1a1406);g.image(POSTER_URL,x+4,y+4,w-8,h-22);}
    else {g.gradient(x+3,y+3,w-6,h-6,0xff171927,o.renk,false);text(g,'✦',x+w/2,y+h/2-15,GOLD);}
    box(g,x,y+h-4,w,4,o.renk);text(g,o.kisa,x+w/2,y+h-12);
}
function beginEffect(p,r,stage){
    var states=p.getStates(),serial=states.getNumber('h10_effect_serial')+1;
    states.setNumber('h10_effect_serial',serial);
    var token=r.id+':'+serial+':'+stage;
    states.setString('h10_effect',token);return token;
}
function effectUI(p,r,token){
    var current=load(p);
    if(!current || current.id!==r.id || String(p.getStates().getString('h10_effect'))!==token)return null;
    return owned(p,r);
}
function shell(p,r,title){
    var ui=mappet.createUI(SCRIPT_ID,'uiHandler').background().closable(true);
    ui.label('').id('h10_owner_'+r.id).visible(false);
    var bg=ui.graphics().rx(0.5,-234).ry(0.5,-143).wh(468,286);
    panel(bg,0,0,468,286,GOLD);box(bg,8,8,452,27,0xff29233a);
    text(bg,'✦ ATHENA • '+title+' ✦',234,22,GOLD);
    ui.graphics().id('scene').rx(0.5,-224).ry(0.5,-103).wh(448,206);
    ui.label('').id('status').rx(0.5,-224).ry(0.5,108).wh(448,20).labelAnchor(0.5,0.5);
    return ui;
}
function slotStrip(ui,r){
    var i,o,x;
    for(i=0;i<40;i++){
        o=i===34?ODULLER[r.prize]:ODULLER[(i*7+r.prize+3)%ODULLER.length];
        if(r.prize!==0 && (i===33||i===35))o=ODULLER[0];
        x=i*70+156;
        var g=ui.graphics().id('h10_card_'+i).rx(0.5,x).ry(0.5,-52).wh(64,84);
        card(g,o,0,0,64,84);g.visible(x>=-224&&x<=224);
    }
    var mask=ui.graphics().rx(0.5,-224).ry(0.5,-58).wh(448,105);
    box(mask,0,0,64,105,DARK);box(mask,384,0,64,105,DARK);
    box(mask,223,0,2,102,GOLD);text(mask,'▼',224,4,GOLD);
    ui.label('§7Canta bandi degil, kader bandi.').rx(0.5,-210).ry(0.5,55).wh(420,20).labelAnchor(0.5,0.5);
}
function slotFrame(u,r,p){
    var scroll=-156+(34*70+32+156)*ease(p),i,x;
    for(i=0;i<40;i++){x=i*70-scroll;var g=u.get('h10_card_'+i);g.rx(0.5,Math.round(x));g.visible(x>=-224&&x+64<=224);}
    return Math.floor((scroll+3)/70);
}
var GAME_SOUNDS=['minecraft:ui.button.click','minecraft:block.note.hat','minecraft:block.note.snare','minecraft:entity.experience_orb.pickup','minecraft:block.note.pling','minecraft:entity.horse.gallop','minecraft:entity.bobber.splash','minecraft:block.chest.locked','minecraft:block.note.xylophone','minecraft:entity.firework.launch'];
function openGame(c,p,r){
    var idx=MACHINES.indexOf(r.machine),ui=shell(p,r,TITLES[idx]),token=beginEffect(p,r,'game');
    ui.button('§6CEO kim?').id('h10_ceo_'+r.id).rx(0.5,-60).ry(0.5,135).wh(120,20).visible(false);
    if(r.machine==='slot')slotStrip(ui,r);
    ui.graphics().id('fx').rx(0.5,-224).ry(0.5,-103).wh(448,206);
    p.openUI(ui);sound(p,'minecraft:block.chest.open',0.8);
    var name=String(p.getName()),frame=0,lastTick=-1,finished=false;
    function tick(cx){
        if(finished)return;
        var pl=cx.getServer().getPlayer(name);if(!pl){finished=true;return;}
        var current=load(pl);if(!current||current.id!==r.id){finished=true;return;}
        var uc=effectUI(pl,r,token);
        if(!uc){finished=true;deliver(cx,pl,current);return;}
        frame++;
        try{
            var motion=Math.max(0,Math.min(1,(frame-24)/110));
            draw(uc.get('scene'),r,motion,frame);
            var mark=r.machine==='slot'?slotFrame(uc,r,motion):Math.floor(ease(motion)*24);
            if(frame<=24){
                var n=3-Math.floor((frame-1)/8),countdown=uc.get('fx');
                countdown.removeAll();panel(countdown,194,73,60,55,GOLD);text(countdown,String(n),224,100,GOLD);
                uc.get('status').label('§eGERI SAYIM • '+n+' §7| '+JOKES[idx]);
                if(frame%8===1)sound(pl,'minecraft:block.note.basedrum',0.7+n*0.15);
            }else if(frame<134){
                if(frame===25)uc.get('fx').removeAll();
                uc.get('status').label(motion>0.74?'§6YAVASLIYOR... §7Son anda CEO mu?!':'§b'+JOKES[idx]);
                if(mark!==lastTick){sound(pl,GAME_SOUNDS[idx],0.7+motion*0.7);lastTick=mark;}
            }else if(frame<147){
                uc.get('status').label('§eSON VIRAJ • §fSonuc kilitleniyor...');
                if(frame===134)sound(pl,'minecraft:block.note.chime',1.4);
            }else{
                uc.get('status').label(ODULLER[r.prize].ad+' §fKAZANDIN!');
                if(frame===147){deliver(cx,pl,current);prizeBurst(pl,r);}
                celebrate(uc.get('fx'),r,frame-147);
                if(ODULLER[r.prize].ozel==='ceo')uc.get('h10_ceo_'+r.id).visible(true);
            }
            uc.sendToPlayer();
            if(frame>=190){finished=true;if(ODULLER[r.prize].ozel==='ceo'&&load(pl).status==='done')openSoru(cx,pl,r);return;}
            cx.scheduleScript(1,tick);
        }catch(e){finished=true;deliver(cx,pl,current);}
    }
    c.scheduleScript(1,tick);
}
function particles(p,type,count){try{var q=p.getPosition();p.getWorld().spawnParticles(mappet.getParticleType(type),true,q.x,q.y+1.8,q.z,count,0.65,0.6,0.65,0.04);}catch(e){}}
function prizeBurst(p,r){
    var o=ODULLER[r.prize];
    particles(p,o.ozel==='kaybolma'?'portal':(r.prize===7||r.prize===8?'largesmoke':'fireworksSpark'),24);
    sound(p,r.prize===7||r.prize===8?'minecraft:block.note.bass':'minecraft:entity.player.levelup',r.prize===8?0.6:1.2);
}
function celebrate(g,r,t){
    g.removeAll();var i,x,y,o=ODULLER[r.prize];
    for(i=0;i<24;i++){x=(i*71+t*(i%2?2:-2)+896)%448;y=(i*23+t*(1+i%3))%206;box(g,x,y,3,5,i%3===0?GOLD:(i%3===1?BLUE:o.renk));}
    panel(g,54,61,340,74,o.renk);text(g,'✦ '+o.ad+' ✦',224,83,GOLD);text(g,o.mesaj,224,110);
}
function ring(g,cx,cy,r,color){for(var i=0;i<64;i++){var a=i*Math.PI/32;box(g,cx+Math.cos(a)*r,cy+Math.sin(a)*r,3,3,color);}}
function pip(g,x,y,face){
    panel(g,x,y,68,68,WHITE);box(g,x+4,y+4,60,60,0xfff7edd8);
    var pts=face===1?[[1,1]]:face===2?[[0,0],[2,2]]:face===3?[[0,0],[1,1],[2,2]]:face===4?[[0,0],[2,0],[0,2],[2,2]]:face===5?[[0,0],[2,0],[1,1],[0,2],[2,2]]:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]];
    for(var i=0;i<pts.length;i++)box(g,x+13+pts[i][0]*18,y+13+pts[i][1]*18,8,8,0xff25213a);
}
// Every final pointer/face/lane maps to the recorded prize; never swap a fake card at the finish.
function prizeAt(r,index,count){return ODULLER[(r.prize-r.prize%count+index)%ODULLER.length];}
function draw(g,r,p,t){
    g.removeAll();g.gradient(0,0,448,206,DARK,0xff202940,false);
    var e=ease(p),i,j,a,x,y,k,win,face,base,white=WHITE,gold=GOLD,blue=BLUE;
    for(i=0;i<14;i++)box(g,(i*79)%448,(i*37+t/3)%206,1,1,0xff50566a);
    if(r.machine==='slot'){
        text(g,'§6§lATHENA RULETI',224,16,gold);panel(g,60,40,328,105,0xff66573a);
        text(g,'40 KART • TEK KADER • TEK FIS',224,184,blue);
    }else if(r.machine==='rulet'){
        ring(g,224,100,87,gold);ring(g,224,100,82,0xff786240);
        win=r.prize%12;
        for(i=0;i<12;i++){a=-Math.PI/2+i*Math.PI/6;panel(g,224+Math.cos(a)*71-23,100+Math.sin(a)*71-10,46,20,i%2?0xffae3846:0xff346858);text(g,prizeAt(r,i,12).kisa,224+Math.cos(a)*71,100+Math.sin(a)*71);}
        a=-Math.PI/2+e*(Math.PI*8+win*Math.PI/6);
        for(i=0;i<20;i++){x=224+Math.cos(a)*i*2.8;y=100+Math.sin(a)*i*2.8;box(g,x,y,3,3,gold);}
        panel(g,194,84,60,30,gold);text(g,'CEO',224,99,gold);
        text(g,p===1?'KAZANAN: '+prizeAt(r,win,12).kisa:'YONETIM KURULU DONUYOR',224,196,blue);
    }else if(r.machine==='zar'){
        panel(g,38,35,372,136,0xff497a65);box(g,45,42,358,122,0xff193b35);
        y=65-Math.abs(Math.sin(p*Math.PI*8))*43*(1-p);
        face=p===1?Math.floor(r.prize/6)+1:1+Math.floor(t/3)%6;pip(g,133+Math.sin(t)*5*(1-p),y,face);
        base=p===1?1+r.prize%6:1+Math.floor(t/4+2)%6;pip(g,246+Math.cos(t)*5*(1-p),y+Math.sin(p*18)*12*(1-p),base);
        text(g,'ZAR BAKANLIGI • KADER MASASI',224,19,gold);
        text(g,p===1?'KOMBİNASYON '+face+' / '+base+' = '+ODULLER[r.prize].kisa:'Takla atan zarlar mesai istiyor...',224,187,gold);
    }else if(r.machine==='yazi'){
        ring(g,224,105,80,0xff5b477b);text(g,'MERKEZ BANKASI: DRAMA REZERVI',224,17,gold);
        var angle=e*(Math.PI*14+(r.prize%2?Math.PI:0)),w=8+Math.abs(Math.cos(angle))*100;
        y=54-Math.sin(p*Math.PI)*35;
        for(i=0;i<6;i++)box(g,224-w/2+i,y+i,w,94,0xff89602e);
        g.gradient(224-w/2,y,w,88,gold,0xffffefab,false);
        if(w>35){text(g,Math.cos(angle)>=0?'YAZI':'TURA',224,y+34,0xff4b2f18);text(g,'✦',224,y+60,0xff4b2f18);}
        text(g,p===1?((r.prize%2?'TURA':'YAZI')+' ZARFI: '+ODULLER[r.prize].kisa):'Havada doner, butceyi yer.',224,187,gold);
    }else if(r.machine==='plinko'){
        panel(g,46,8,356,188,0xff72583e);
        for(i=0;i<6;i++)for(j=0;j<7;j++){x=68+j*46+(i%2)*12;y=29+i*21;box(g,x,y,5,5,gold);box(g,x+1,y+1,2,2,white);}
        win=r.prize%7;
        for(i=0;i<7;i++){panel(g,55+i*48,157,46,31,i===win&&p===1?gold:0xff36526e);text(g,prizeAt(r,i,7).kisa,78+i*48,174);}
        var row=p*7,local=row-Math.floor(row),dest=78+win*48;
        x=224+(dest-224)*p+Math.sin(Math.floor(row)*2.2)*30*Math.sin(p*Math.PI);
        y=14+p*142-Math.sin(local*Math.PI)*8*(1-p);panel(g,x-7,y-7,14,14,gold);text(g,'P',x,y,white);
        text(g,'PATATES YERCEKIMINE TESLIM',224,201,blue);
    }else if(r.machine==='at'){
        var names=['TERLIK','PATATES','MUDUR','TAVUK'];win=r.prize%4;
        for(i=0;i<4;i++){
            y=24+i*41;box(g,12,y+26,424,2,0xff65775a);box(g,12,y+29,424,10,i%2?0xff334c39:0xff283c30);
            text(g,names[i],45,y+8,blue);
            x=87+(i===win?302:243-i*9)*e+Math.sin(t*0.65+i)*12*Math.sin(p*Math.PI);
            var bounce=Math.abs(Math.sin(t*0.8+i))*5*(1-p);
            box(g,x,y-bounce,27,14,i===win?gold:0xffb98961);box(g,x+23,y-13-bounce,9,19,0xffdcc2a0);box(g,x+29,y-14-bounce,10,9,0xffdcc2a0);
            box(g,x+25,y-17-bounce,3,6,gold);box(g,x+32,y-11-bounce,2,2,DARK);
            for(j=0;j<2;j++){box(g,x+4+j*16+Math.sin(t+j*3)*3*(1-p),y+14-bounce,4,11,white);}
            for(j=0;j<3;j++)box(g,x-8-j*7,y+20+j%2*3,4,2,0xff8c9a7a);
            text(g,prizeAt(r,i,4).kisa,154+i*55,199,i===win?gold:white);
        }
        for(i=0;i<16;i++)box(g,421+(i%2)*6,10+Math.floor(i/2)*22,6,11,i%3?white:DARK);
        text(g,p===1?names[win]+' BURUN FARKIYLA!':'TERLIK HIPODROMU • SON DUZLUK',224,8,gold);
    }else if(r.machine==='balik'){
        g.gradient(0,66,448,140,0xff236a85,0xff0d253f,false);
        for(i=0;i<12;i++){x=(i*43+t*2)%448;y=77+i%4*24;box(g,x,y,25,2,blue);}
        for(i=0;i<7;i++){x=(i*81+t*(i%2?1:-1)+448)%448;y=110+i%3*28;box(g,x,y,18,7,i%2?gold:0xff9a8ed9);box(g,x+17,y-3,5,13,blue);box(g,x+3,y+2,2,2,white);}
        box(g,30,25,100,4,0xffa2714b);box(g,125,25,8,30,0xffa2714b);
        var drop=Math.min(p/0.48,1),pull=Math.max(0,(p-0.65)/0.35);
        x=242+Math.sin(t/7)*8*(1-p);y=27+drop*103-pull*100;
        box(g,132,27,x-132,1,white);box(g,x,27,1,Math.max(2,y-27),white);box(g,x-4,y,9,7,gold);
        if(p>0.65){panel(g,x-31,y+10,64,64,ODULLER[r.prize].renk);text(g,ODULLER[r.prize].kisa,x+1,y+43);}
        for(i=0;i<4;i++){a=t/8+i;ring(g,x,129,8+i*5+Math.sin(a)*3,0xff4f9aaf);}
        text(g,p>0.65?'OLTADA: '+ODULLER[r.prize].kisa:'CORAP AVCISI • SAMANDIRAYA BAK',224,196,gold);
    }else if(r.machine==='kasa'){
        text(g,'CEO KASASI • SIFRE: PATATES123',224,12,gold);
        panel(g,112,36,224,146,0xff798191);panel(g,123,45,202,128,0xff525b6b);
        var lift=ease(Math.max(0,(p-0.6)/0.4));
        for(i=0;i<8;i++){a=i*Math.PI/4+t/10;box(g,224+Math.cos(a)*70*lift,103+Math.sin(a)*65*lift,5,5,gold);}
        if(p>0.6)card(g,ODULLER[r.prize],190,65-25*lift,68,92);
        var door=202*(1-lift);panel(g,123,45,Math.max(6,door),128,0xff7c8595);
        if(lift<0.8){ring(g,123+door/2,107,25,white);a=e*Math.PI*10;box(g,123+door/2+Math.cos(a)*17,107+Math.sin(a)*17,7,7,gold);}
        for(i=0;i<3;i++){panel(g,170+i*38,181,32,19,0xff445064);text(g,p>0.6?'✓':String((Math.floor(t/4)+i*3)%10),186+i*38,191,p>0.6?0xff77ee99:gold);}
    }else if(r.machine==='cark'){
        win=r.prize%8;var rot=e*(Math.PI*10-win*Math.PI/4);
        ring(g,224,101,88,gold);ring(g,224,101,84,blue);
        for(i=0;i<8;i++){a=-Math.PI/2+i*Math.PI/4+rot;x=224+Math.cos(a)*64;y=101+Math.sin(a)*64;panel(g,x-31,y-12,62,24,i%2?0xff9d4b86:0xff386c92);text(g,prizeAt(r,i,8).kisa,x,y);}
        for(i=0;i<24;i++){a=i*Math.PI/12;box(g,224+Math.cos(a)*87,101+Math.sin(a)*87,4,4,(t+i)%6<3?gold:WHITE);}
        panel(g,204,83,40,36,gold);text(g,'IK',224,101);text(g,'▼',224,7,gold);
        text(g,p===1?'IBRE: '+prizeAt(r,win,8).kisa:'IK DEPARTMANI KADERINI CEVIRIYOR',224,198,gold);
    }else if(r.machine==='roket'){
        for(i=0;i<30;i++){x=(i*73)%440;y=(i*29+t*(1+e*5))%202;box(g,x,y,2,2+e*5,white);}
        panel(g,18,13,103,42,0xff425b79);text(g,'TAVUK-1',69,25,gold);text(g,Math.floor(e*200)+' UI km',69,43,blue);
        win=r.prize%5;
        for(i=0;i<5;i++){panel(g,164+i*53,14,50,25,i===win&&p===1?gold:0xff40536f);text(g,prizeAt(r,i,5).kisa,189+i*53,27);}
        var launch=ease(Math.max(0,(p-0.2)/0.8));y=136-launch*86;x=224+Math.sin(t/3)*6*Math.sin(p*Math.PI);
        for(i=0;i<8;i++)box(g,x-16-i*3,y+48+i*4,32+i*6,3,0xff464b58);
        box(g,x-9,y+46,18,16+t%9,0xffff753b);box(g,x-4,y+46,8,10+t%7,gold);
        panel(g,x-16,y,32,48,white);box(g,x-10,y-11,20,11,gold);box(g,x-5,y-18,10,7,gold);
        box(g,x-26,y+30,10,22,0xffda4c55);box(g,x+16,y+30,10,22,0xffda4c55);
        panel(g,x-7,y+10,14,14,blue);text(g,'T',x,y+34,DARK);
        if(p===1){card(g,ODULLER[r.prize],338,76,64,84);text(g,'KARGO TESLIM!',370,173,gold);}
        text(g,p<0.2?'MOTORLAR ISINIYOR...':'OYUNCU YERDE • TAVUK YORUNGEDE',224,198,gold);
    }
    if(t<=24){panel(g,194,73,60,55,gold);text(g,String(3-Math.floor((t-1)/8)),224,100,gold);}
}
function uiHandler(c){
    var p=player(c);if(!p)return;var r=load(p);if(!r)return;var u=owned(p,r);if(!u)return;
    if(r.status!=='done'||ODULLER[r.prize].ozel!=='ceo')return;
    var last=String(u.getLast());if(!u.get(last))return;
    var token=String(p.getStates().getString('h10_effect'));
    if(last==='h10_ceo_'+r.id)openSoru(c,p,r);
    else if(last==='h10_evet_'+r.id && /:(question|confirm)$/.test(token))openEvet(c,p,r);
    else if(last==='h10_hayir_'+r.id && /:question$/.test(token))openEminMisin(c,p,r);
    else if(last==='h10_eminim_'+r.id && /:confirm$/.test(token))kaybet(c,p,r);
    else if(last==='h10_kapat_'+r.id){beginEffect(p,r,'closed');p.closeUI();}
}
// Original CEO interaction restored; all stages keep the owner's chip ID and a fresh effect token.
function openSoru(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'CEO ILE TANISMA'),g=u.get('scene');beginEffect(p,r,'question');
    panel(g,186,4,76,92,GOLD);g.image(POSTER_URL,190,8,68,84);
    text(g,"CEO'yu ogrenmek ister misin?",224,122,WHITE);
    u.get('status').label('§6✦ ATHENA CEO ✦');
    u.button('§a§l✔ Evet').id('h10_evet_'+r.id).rx(0.5,-105).ry(0.5,43).wh(100,24).background(0x003300);
    u.button('§c§l✖ Hayir').id('h10_hayir_'+r.id).rx(0.5,5).ry(0.5,43).wh(100,24).background(0x330000);
    p.openUI(u);sound(p,'minecraft:block.note.pling',1.2);
}
function openEminMisin(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'EMIN MISIN? :('),g=u.get('scene'),swap=Math.random()<0.5;beginEffect(p,r,'confirm');
    panel(g,186,3,76,92,GOLD);g.image(POSTER_URL,190,7,68,84);
    text(g,'Emin misin? :(',224,120,GOLD);text(g,'CEO cok uzuldu...',224,143,WHITE);
    u.get('status').label('§7Son karariniz mi? Yonetim kurulu bekliyor.');
    u.button('§aTamam ogrenecegim').id('h10_evet_'+r.id).rx(0.5,swap?5:-135).ry(0.5,64).wh(130,24).background(0x003300);
    u.button('§cEminim').id('h10_eminim_'+r.id).rx(0.5,swap?-135:5).ry(0.5,64).wh(130,24).background(0x330000);
    p.openUI(u);sound(p,'minecraft:entity.villager.ambient',1.4);
}
var ZOOM=[0.12,0.3,0.55,0.8,1.12,0.92,1.05,0.98,1.0];
function hologram(p){
    try{var q=p.getPosition(),m=mappet.createMorph('{Billboard:1b,Lighting:0b,Shaded:0b,Pose:{S:[3.5f,3.5f,3.5f]},Texture:"'+POSTER_URL+'",Name:"blockbuster.image"}');
        p.getWorld().displayMorph(m,160,q.x,q.y+3.2,q.z,0,0,64,p);
    }catch(e){}
}
function openEvet(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'CEO REVEAL'),token=beginEffect(p,r,'reveal'),name=String(p.getName());
    var i,w,h,g;
    for(i=0;i<ZOOM.length;i++){
        w=Math.max(8,Math.round(165*ZOOM[i]));h=Math.max(8,Math.round(175*ZOOM[i]));
        g=u.graphics().id('h10_zoom_'+i).rx(0.5,-w/2-3).ry(0.5,-94+(175-h)/2).wh(w+6,h+6);
        box(g,0,0,w+6,h+6,GOLD);g.image(POSTER_URL,3,3,w,h);g.visible(false);
    }
    u.graphics().id('confetti').rx(0.5,-224).ry(0.5,-103).wh(448,206);
    u.button('§f§lKapat').id('h10_kapat_'+r.id).rx(0.5,-50).ry(0.5,134).wh(100,22).visible(false);
    p.openUI(u);
    var frame=0,finished=false,words=['§6§lC','§6§lC .','§6§lC . E','§6§lC . E .','§6§lC . E . O','§6§l★ C . E . O ★'];
    function tick(cx){
        if(finished)return;
        var pl=cx.getServer().getPlayer(name);if(!pl){finished=true;return;}
        var uc=effectUI(pl,r,token);if(!uc){finished=true;return;}
        frame++;
        if(frame<=18){
            uc.get('status').label(words[Math.min(5,Math.floor((frame-1)/3))]);
            sound(pl,frame%2?'minecraft:block.note.basedrum':'minecraft:block.note.snare',1+frame*0.03);
        }else{
            var z=Math.min(8,Math.floor((frame-19)/2));
            for(var j=0;j<ZOOM.length;j++)uc.get('h10_zoom_'+j).visible(j===z);
            if(frame===19)sound(pl,'minecraft:entity.chicken.egg',0.6);
            if(frame===27)sound(pl,'minecraft:entity.slime.jump',0.8);
            if(frame>=35){
                uc.get('status').label('§6§l★ C . E . O ★ §eArtik CEO yu taniyorsun!');
                uc.get('h10_kapat_'+r.id).visible(true);
                var fx=uc.get('confetti');fx.removeAll();
                for(j=0;j<32;j++)box(fx,(j*61+frame*(j%2?1:-1)+896)%448,(j*17+frame*3)%206,3,5,j%3===0?GOLD:(j%3===1?BLUE:0xffff7eae));
                if(frame===35){particles(pl,'fireworksSpark',40);particles(pl,'totem',24);hologram(pl);sound(pl,'minecraft:entity.firework.blast',1);sound(pl,'minecraft:entity.villager.yes',1);}
                var note=frame-35;
                if(note===0||note===3||note===6||note===9||note===15)sound(pl,'minecraft:block.note.harp',0.7+Math.min(note,9)*0.08);
                if(note===9)sound(pl,'minecraft:block.note.bell',1.4);
                if(note%10===0){particles(pl,'heart',3);particles(pl,'note',4);particles(pl,'fireworksSpark',8);sound(pl,'minecraft:entity.firework.twinkle',1+note/120);}
            }
        }
        uc.sendToPlayer();
        if(frame<95)cx.scheduleScript(2,tick);else finished=true;
    }
    c.scheduleScript(2,tick);
}
function kaybet(c,p,r){
    if(!owned(p,r))return;
    var u=shell(p,r,'KENDIN KAYBETTIN'),token=beginEffect(p,r,'refusal'),name=String(p.getName());
    u.button('§fKapat').id('h10_kapat_'+r.id).rx(0.5,-50).ry(0.5,134).wh(100,22);
    p.openUI(u);p.send('§cKendin kaybettin. §7Poster sende kaldi; sadece UI tavugu ucuyor.');
    var frame=0,finished=false;
    function tick(cx){
        if(finished)return;var pl=cx.getServer().getPlayer(name);if(!pl){finished=true;return;}
        var uc=effectUI(pl,r,token);if(!uc){finished=true;return;}frame++;
        var g=uc.get('scene');
        if(frame<=24){
            g.removeAll();panel(g,60,32,328,127,0xff98618c);text(g,'KENDIN KAYBETTIN :(',224,71,GOLD);text(g,'wah... wah... wahhh...',224,103,WHITE);
            if(frame===1||frame===5||frame===9||frame===13||frame===15||frame===17||frame===19)sound(pl,'minecraft:block.note.bass',0.92-frame*0.013);
            uc.get('status').label('§7CEO nun huzunlu trompeti...');
        }else{
            var progress=Math.min(1,(frame-24)/65);
            draw(g,{machine:'roket',prize:r.prize},progress,frame+24);
            // UI-only spinning chicken satellite; the real player is never moved.
            var a=frame*0.35,cx2=224+Math.cos(a)*65*(1-progress),cy2=120-progress*100+Math.sin(a)*16;
            panel(g,cx2-15,cy2-10,30,20,WHITE);box(g,cx2+9,cy2-14,12,12,WHITE);box(g,cx2+19,cy2-8,6,4,GOLD);box(g,cx2+12,cy2-18,6,5,0xfff34b51);
            if(frame===25){sound(pl,'minecraft:entity.firework.launch',0.6);sound(pl,'minecraft:entity.chicken.hurt',0.5);}
            if(frame%6===0){sound(pl,'minecraft:entity.chicken.ambient',0.8+progress);particles(pl,'cloud',4);}
            uc.get('status').label('§cAAAAA! §7Oyuncu yerde, tavuk uzayda • '+Math.floor(progress*200)+' UI km');
            if(progress===1){text(g,'Hoscakal o/ • Bir dahaki sefere Evet de!',224,103,GOLD);uc.get('status').label('§fHoscakal o/ §7Poster odulun sende kaldi.');if(frame===89){particles(pl,'fireworksSpark',30);sound(pl,'minecraft:entity.firework.blast',1);}}
        }
        uc.sendToPlayer();if(frame<105)cx.scheduleScript(2,tick);else finished=true;
    }
    c.scheduleScript(2,tick);
}

function slot(c) { play(c,"slot"); }
function useSlot(c) { slot(c); }
function fisVerSlot(c) { grant(c,"slot"); }
function rulet(c) { play(c,"rulet"); }
function useRulet(c) { rulet(c); }
function fisVerRulet(c) { grant(c,"rulet"); }
function zar(c) { play(c,"zar"); }
function useZar(c) { zar(c); }
function fisVerZar(c) { grant(c,"zar"); }
function yazi(c) { play(c,"yazi"); }
function useYazi(c) { yazi(c); }
function fisVerYazi(c) { grant(c,"yazi"); }
function plinko(c) { play(c,"plinko"); }
function usePlinko(c) { plinko(c); }
function fisVerPlinko(c) { grant(c,"plinko"); }
function at(c) { play(c,"at"); }
function useAt(c) { at(c); }
function fisVerAt(c) { grant(c,"at"); }
function balik(c) { play(c,"balik"); }
function useBalik(c) { balik(c); }
function fisVerBalik(c) { grant(c,"balik"); }
function kasa(c) { play(c,"kasa"); }
function useKasa(c) { kasa(c); }
function fisVerKasa(c) { grant(c,"kasa"); }
function cark(c) { play(c,"cark"); }
function useCark(c) { cark(c); }
function fisVerCark(c) { grant(c,"cark"); }
function roket(c) { play(c,"roket"); }
function useRoket(c) { roket(c); }
function fisVerRoket(c) { grant(c,"roket"); }