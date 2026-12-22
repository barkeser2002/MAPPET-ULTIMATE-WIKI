// =====================================================================
//  ATHENA RULETI — KASA + KOMIK ODULLER  (Mappet 1.12.2 / Nashorn)
//  Calistirinca TUM oyunculara:
//   1) CS tarzi rulet: kartlar kayar, yavaslar, RASTGELE odul cikar
//      (CEO posteri, Kaybolma Esyasi, komik NBT'li esyalar).
//   2) Cikan odul oyuncuya verilir + odule ozel komik efekt.
//   3) CEO posteri cikarsa: "CEO'yu ogrenmek ister misin?"
//      [Evet]  -> davul + daktilo "C.E.O" + poster ZIPLAYARAK buyur + konfeti + fanfar
//      [Hayir] -> "Emin misin? :(" -> [Eminim] -> huzunlu trompet "wah wah wah",
//                 tavuk sesleriyle FIRLDONDURARAK 200 blok yukari roket.
//
//  ONEMLI: Script ID'si SCRIPT_ID ile ayni olmali (varsayilan "ceo_poster").
//  Java.type KULLANMAZ -> ClassFilter guvenlik yamasinda calisir.
//  Calistir: /mp script exec @p ceo_poster
// =====================================================================

var SCRIPT_ID  = "ceo_poster";   // Mappet'teki script adi
var POSTER_URL = "https://ornek.com/ceo-poster.jpg";
var POSTER_W   = 165;
var POSTER_H   = 195;
var UCUS_BLOK  = 200;
var UCUS_HIZ   = 4;

// --- kasa ---
var KART_SAYISI = 40;
var KAZANAN     = 34;
var KART_W      = 64;
var KART_H      = 84;
var ARALIK      = 6;
var PENCERE     = 160;
var SURE_TICK   = 110;
var BEKLE_TICK  = 40;
var HOLOGRAM_TICK = 160;
var PANEL_RENK  = 0xff101010;

// Odul havuzu: kisa = kart yazisi, renk = ARGB nadirlik, agirlik = cikma sansi,
// nbt = esya (createItemNBT), ses/mesaj = cikinca komik tepki.
// "ceo" = CEO posteri (soru menusu acar), "kaybolma" = verdigin NBT.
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
      ses: "minecraft:entity.pig.ambient", mesaj: "§aDomuzlar artık seni takip ediyor." }
];

// Gonderdigin NBT (dis kabuk dahil; asagida Stack kismi alinir).
var POSTER_NBT = '{Transform:"",Name:"item",ForcedSettings:0b,Stack:{id:"mappet:custom_block",Count:1b,tag:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}},Damage:0s}}';

// Kaybolma esyasi (verdigin NBT).
var KAYBOLMA_NBT = '{id:"mappet:custom_block",Count:2b,tag:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{BlockEntityTag:{RedstonePower:0,id:"mappet:custom_block",ItemData:{CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}}},CustomBlock:{InventoryMorph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},AppearanceMode:"morph",InventoryTransform:{P:[0.8125f,0.8125f,0.03125f],S:[2.0f,2.0f,2.0f]},FirstPersonTransform:{P:[1.15625f,0.9375f,0.03125f],S:[-0.3f,0.95f,0.95f]},Light:15,UseInventoryMorph:1b,Morph:{Hitbox:{Eye:0.9f,Sneak:1.65f,Height:1.8f,Width:0.01f},Lighting:0b,EquipmentSlot:"chest",Transform:"none",Texture:"https://ornek.com/ceo-poster.jpg",Name:"item",ForcedSettings:0b,Stack:{id:"minecraft:diamond_hoe",Count:1b,Damage:0s}},Sound:"wood",HeldTransform:{P:[0.3125f,1.6875f,5.6875f],R:[81.9258f,-2.049726f,-0.948488f],S:[5.25f,6.0f,70.5f]},Hardness:36.0f,WorldTransform:{P:[0.0f,6.59375f,0.0f],S:[11.0f,13.0f,4.0f]}},display:{Lore:["(+NBT)"]}},Damage:0s}';

// =====================================================================
//  YARDIMCILAR (guvenli)
// =====================================================================
function sidOf(c)
{
    try { var s = c.getScript(); if (s) return String(s); } catch (e) {}
    return SCRIPT_ID;
}

function yeniUI(sid)
{
    return mappet.createUI(sid, "uiHandler").background().closable(true);
}

function makePoster()
{
    return mappet.createItem(mappet.createCompound(POSTER_NBT).getCompound("Stack"));
}

function ses(pl, id, vol, pitch)
{
    try { var q = pl.getPosition(); pl.getWorld().playSound(id, q.x, q.y, q.z, vol, pitch); } catch (e) {}
}

function parca(pl, tip, x, y, z, n, dx, dy, dz, hiz)
{
    try { pl.getWorld().spawnParticles(mappet.getParticleType(tip), true, x, y, z, n, dx, dy, dz, hiz); } catch (e) {}
}

function komut(c, cmd)
{
    try { c.getServer().executeCommand(cmd); } catch (e) {}
}

function baslik(c, pl, ust, alt)
{
    var n = pl.getName();
    komut(c, "title " + n + " times 3 40 10");
    if (alt) komut(c, "title " + n + " subtitle " + JSON.stringify({ text: alt }));
    komut(c, "title " + n + " title " + JSON.stringify({ text: ust }));
}

function patlama(pl)
{
    var q = pl.getPosition();
    parca(pl, "fireworksSpark", q.x, q.y + 2.2, q.z, 120, 0.6, 0.6, 0.6, 0.25);
    parca(pl, "totem", q.x, q.y + 1.2, q.z, 80, 0.5, 0.8, 0.5, 0.6);
    ses(pl, "minecraft:entity.firework.blast", 1.2, 1.0);
    ses(pl, "minecraft:entity.firework.twinkle", 1.0, 1.0);
}

function hologram(pl)
{
    try
    {
        var q = pl.getPosition();
        var m = mappet.createMorph('{Billboard:1b,Lighting:0b,Shaded:0b,Pose:{S:[3.5f,3.5f,3.5f]},Texture:"' + POSTER_URL + '",Name:"blockbuster.image"}');
        pl.getWorld().displayMorph(m, HOLOGRAM_TICK, q.x, q.y + 3.2, q.z, 0, 0, 64, pl);
    }
    catch (e) {}
}

// melodi: [[tick, ses, pitch], ...]  (tick = baslangictan itibaren)
function melodi(c, name, notalar)
{
    notalar.forEach(function (n)
    {
        c.scheduleScript(Math.max(1, n[0]), function (cx)
        {
            var pl = cx.getServer().getPlayer(name);
            if (pl) ses(pl, n[1], 1.0, n[2]);
        });
    });
}

// =====================================================================
//  ODUL YARDIMCILARI
// =====================================================================
function rastgeleOdul()
{
    var top = 0, i;
    for (i = 0; i < ODULLER.length; i++) top += ODULLER[i].agirlik;
    var r = Math.random() * top;
    for (i = 0; i < ODULLER.length; i++)
    {
        r -= ODULLER[i].agirlik;
        if (r <= 0) return ODULLER[i];
    }
    return ODULLER[ODULLER.length - 1];
}

function odulEsyasi(o)
{
    if (o.ozel === "ceo") return makePoster();
    if (o.ozel === "kaybolma") return mappet.createItemNBT(KAYBOLMA_NBT);
    return mappet.createItemNBT(o.nbt);
}

// =====================================================================
//  GIRIS: herkese rulet
// =====================================================================
function main(c)
{
    var sid = sidOf(c);
    var players = c.getServer().getAllPlayers();
    var ok = 0;
    var s = c.getSubject();

    for (var i = 0; i < players.size(); i++)
    {
        var p = players.get(i);
        try
        {
            openKasa(c, p, sid);
            ok++;
        }
        catch (e)
        {
            if (s && s.isPlayer()) s.send("§crulet hata (" + p.getName() + "): " + e);
        }
    }
    if (s && s.isPlayer()) s.send("§aAthena ruleti " + ok + "/" + players.size() + " oyuncuya acildi. §7(script id: " + sid + ")");
}

// =====================================================================
//  KASA (kayan kartlar, rastgele odul)
// =====================================================================
function kartX(i, scroll) { return i * (KART_W + ARALIK) - scroll; }
function kartGorunur(x)   { return x >= -(PENCERE + KART_W + 4) && x + KART_W <= PENCERE + KART_W + 4; }

function kartCiz(g, o)
{
    g.rect(0, 0, KART_W, KART_H, o.ozel === "ceo" ? 0xffe4ae39 : 0xff2a2a2a);
    if (o.ozel === "ceo")
    {
        g.rect(2, 2, KART_W - 4, KART_H - 4, 0xff1a1406);
        g.image(POSTER_URL, 4, 4, KART_W - 8, KART_H - 22);
        g.text(o.kisa, KART_W / 2, KART_H - 9, 0xffffffff, 0.5, 0.5);
    }
    else
    {
        g.gradient(2, 2, KART_W - 4, KART_H - 4, 0xff1c1c1c, o.renk, false);
        g.rect(0, KART_H - 4, KART_W, 4, o.renk);
        g.text(o.kisa, KART_W / 2, KART_H / 2, 0xffffffff, 0.5, 0.5);
    }
}

function openKasa(c, p, sid)
{
    var kazanan = rastgeleOdul();
    var serit = [];
    for (var n = 0; n < KART_SAYISI; n++) serit.push(n === KAZANAN ? kazanan : rastgeleOdul());
    // "az kalsin" efekti: kazananin yanlarina CEO koy (kazanan CEO degilse)
    if (kazanan.ozel !== "ceo") { serit[KAZANAN - 1] = ODULLER[0]; serit[KAZANAN + 1] = ODULLER[0]; }

    var stride = KART_W + ARALIK;
    var jitter = Math.floor(Math.random() * (KART_W - 16)) - (KART_W - 16) / 2;
    var s0 = -PENCERE + 4;
    var s1 = KAZANAN * stride + KART_W / 2 + jitter;

    var ui = mappet.createUI(sid, "uiHandler").background().closable(true);
    var panelW = (PENCERE + KART_W + 10) * 2;

    ui.graphics().rx(0.5, -panelW / 2).ry(0.5, -80).wh(panelW, 160).rect(0, 0, panelW, 160, PANEL_RENK);
    ui.label("§6§lATHENA RULETI").rx(0.5, -130).ry(0.5, -72).w(260).labelAnchor(0.5, 0.5).color(0xffffff);

    for (var i = 0; i < KART_SAYISI; i++)
    {
        var x = kartX(i, s0);
        var g = ui.graphics().id("k" + i).rx(0.5, x).ry(0.5, -KART_H / 2 + 6).wh(KART_W, KART_H);
        kartCiz(g, serit[i]);
        g.visible(kartGorunur(x));
    }

    ui.graphics().rx(0.5, -panelW / 2).ry(0.5, -60).wh(panelW / 2 - PENCERE, 130).rect(0, 0, panelW / 2 - PENCERE, 130, PANEL_RENK);
    ui.graphics().rx(0.5, PENCERE).ry(0.5, -60).wh(panelW / 2 - PENCERE, 130).rect(0, 0, panelW / 2 - PENCERE, 130, PANEL_RENK);
    ui.graphics().rx(0.5, -1).ry(0.5, -KART_H / 2).wh(2, KART_H + 12).rect(0, 0, 2, KART_H + 12, 0xffe4ae39);
    ui.label("§6▼").rx(0.5, -10).ry(0.5, -KART_H / 2 - 12).w(20).labelAnchor(0.5, 0.5).color(0xffffff);
    ui.label("§7Rulet donuyor...").id("durum").rx(0.5, -150).ry(0.5, 62).w(300).labelAnchor(0.5, 0.5).color(0xffffff);

    p.openUI(ui);
    ses(p, "minecraft:block.chest.open", 1.0, 0.8);

    var name = p.getName();
    var t = 0, sonKart = -1;

    function tick(ctx)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var uc = pl.getUIContext();
        if (!uc) return;

        t++;
        var k = Math.min(t / SURE_TICK, 1);
        var e = 1 - Math.pow(1 - k, 4);
        var scroll = s0 + (s1 - s0) * e;

        for (var i = 0; i < KART_SAYISI; i++)
        {
            var comp = uc.get("k" + i);
            if (!comp) continue;
            var x = Math.round(kartX(i, scroll));
            comp.rx(0.5, x);
            comp.visible(kartGorunur(x));
        }

        var altKart = Math.floor((scroll + ARALIK / 2) / stride);
        if (altKart !== sonKart)
        {
            sonKart = altKart;
            ses(pl, "minecraft:ui.button.click", 0.4, 1.0 + 0.6 * e);
        }

        if (k >= 1)
        {
            var lbl = uc.get("durum");
            if (lbl) lbl.label(kazanan.ad + " §fKAZANDIN!");
            uc.sendToPlayer();
            odulVer(ctx, pl, kazanan, sid);
            return;
        }

        uc.sendToPlayer();
        ctx.scheduleScript(1, tick);
    }

    c.scheduleScript(1, tick);
}

function odulVer(c, pl, o, sid)
{
    var name = pl.getName();
    try { pl.giveItem(odulEsyasi(o), true, true); }
    catch (e) { pl.send("§cOdul verilemedi (" + o.ad + "): " + e); }

    baslik(c, pl, o.ad, o.mesaj);
    ses(pl, o.ses, 1.0, 1.0);
    pl.send(o.ad + " §7» " + o.mesaj);

    if (o.ozel === "ceo")
    {
        patlama(pl);
        hologram(pl);
        c.scheduleScript(BEKLE_TICK, function (c2)
        {
            var pl2 = c2.getServer().getPlayer(name);
            if (!pl2) return;
            pl2.closeUI();
            openSoru(c2, pl2, sid);
        });
        return;
    }

    // odule ozel komik efekt
    var q = pl.getPosition();
    if (o.ozel === "kaybolma")
    {
        parca(pl, "portal", q.x, q.y + 1, q.z, 120, 0.6, 1.0, 0.6, 0.8);
        parca(pl, "largesmoke", q.x, q.y + 1, q.z, 40, 0.4, 0.8, 0.4, 0.02);
    }
    else if (o.renk === 0xffeb4b4b)
    {
        patlama(pl);
    }
    else if (o.kisa.indexOf("Hiçlik") >= 0 || o.kisa.indexOf("Çorap") >= 0)
    {
        parca(pl, "largesmoke", q.x, q.y + 2, q.z, 20, 0.3, 0.2, 0.3, 0.01);
        melodi(c, name, [[1, "minecraft:block.note.bass", 0.8], [8, "minecraft:block.note.bass", 0.7], [15, "minecraft:block.note.bass", 0.6]]);
    }
    else
    {
        parca(pl, "happyVillager", q.x, q.y + 1, q.z, 30, 0.8, 0.8, 0.8, 0);
        parca(pl, "fireworksSpark", q.x, q.y + 2, q.z, 40, 0.5, 0.5, 0.5, 0.15);
        ses(pl, "minecraft:entity.player.levelup", 0.8, 1.2);
    }

    c.scheduleScript(BEKLE_TICK, function (c2)
    {
        var pl2 = c2.getServer().getPlayer(name);
        if (pl2) pl2.closeUI();
    });
}

// =====================================================================
//  SORU
// =====================================================================
function openSoru(c, p, sid)
{
    var ui = yeniUI(sid);

    var g = ui.graphics().rx(0.5, -36).y(10).wh(72, 84);
    g.rect(0, 0, 72, 84, 0xffe4ae39);
    g.image(POSTER_URL, 3, 3, 66, 78);

    ui.label("§6§l✦ ATHENA ✦").rx(0.5).y(104).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);
    ui.label("§fCEO'yu ogrenmek ister misin?").rx(0.5).y(122).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);

    ui.button("§a§l✔ Evet").id("evet").rx(0.5, -105).y(146).wh(100, 24).anchorX(0).background(0x003300);
    ui.button("§c§l✖ Hayir").id("hayir").rx(0.5, 5).y(146).wh(100, 24).anchorX(0).background(0x330000);

    p.openUI(ui);
    ses(p, "minecraft:block.note.pling", 1.0, 1.2);
}

// "Emin misin?" — butonlarin yeri her seferinde degisir :)
function openEminMisin(c, p, sid)
{
    var ui = yeniUI(sid);
    var ters = Math.random() < 0.5;

    ui.label("§e§lEmin misin? :(").rx(0.5).y(60).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);
    ui.label("§7CEO cok uzuldu...").rx(0.5).y(78).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);

    ui.button("§a§lTamam ogrenecegim").id("evet").rx(0.5, ters ? 5 : -125).y(104).wh(120, 24).anchorX(0).background(0x003300);
    ui.button("§c§lEminim").id("eminim").rx(0.5, ters ? -125 : 5).y(104).wh(120, 24).anchorX(0).background(0x330000);

    p.openUI(ui);
    ses(p, "minecraft:entity.villager.ambient", 1.0, 1.4);
}

// =====================================================================
//  EVET: davul + daktilo C.E.O + ziplayarak buyuyen poster + konfeti
// =====================================================================
var ZOOM = [0.12, 0.3, 0.55, 0.8, 1.12, 0.92, 1.05, 0.98, 1.0];

function openEvet(c, p, sid)
{
    var ui = yeniUI(sid);
    var name = p.getName();

    ui.label("").id("yazi").rx(0.5).y(12).w(300).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);

    var cy = 28 + POSTER_H / 2 + 6;
    for (var i = 0; i < ZOOM.length; i++)
    {
        var w = Math.max(8, Math.round(POSTER_W * ZOOM[i]));
        var h = Math.max(8, Math.round(POSTER_H * ZOOM[i]));
        var g = ui.graphics().id("z" + i).rx(0.5, -Math.round(w / 2) - 3).y(Math.round(cy - h / 2) - 3).wh(w + 6, h + 6);
        g.rect(0, 0, w + 6, h + 6, 0xffe4ae39);
        g.image(POSTER_URL, 3, 3, w, h);
        g.visible(false);
    }

    ui.button("§f§lKapat").id("kapat").rx(0.5).y(40 + POSTER_H + 6).wh(100, 22).anchorX(0.5).background(0x111111).visible(false);

    p.openUI(ui);

    // 1) davul rulosu + daktilo
    var yazilar = ["§6§lC", "§6§lC .", "§6§lC . E", "§6§lC . E .", "§6§lC . E . O", "§6§l★ C . E . O ★"];
    var adim = 0;

    function davul(ctx)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var uc = pl.getUIContext();
        if (!uc) return;

        if (adim < 18)
        {
            ses(pl, adim % 2 ? "minecraft:block.note.snare" : "minecraft:block.note.basedrum", 0.9, 1.0 + adim * 0.03);
            var yi = Math.min(yazilar.length - 1, Math.floor(adim / 3));
            var y = uc.get("yazi"); if (y) y.label(yazilar[yi]);
            uc.sendToPlayer();
            adim++;
            ctx.scheduleScript(2, davul);
            return;
        }
        zoom(ctx, 0);
    }

    // 2) poster ziplayarak buyur
    function zoom(ctx, f)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var uc = pl.getUIContext();
        if (!uc) return;

        for (var i = 0; i < ZOOM.length; i++)
        {
            var z = uc.get("z" + i);
            if (z) z.visible(i === f);
        }
        if (f === 0) ses(pl, "minecraft:entity.chicken.egg", 1.0, 0.6);
        if (f === 4) ses(pl, "minecraft:entity.slime.jump", 1.0, 0.8);

        if (f < ZOOM.length - 1)
        {
            uc.sendToPlayer();
            ctx.scheduleScript(2, function (c3) { zoom(c3, f + 1); });
            return;
        }

        var k = uc.get("kapat"); if (k) k.visible(true);
        var y = uc.get("yazi"); if (y) y.label("§6§l★ ATHENA CEO ★");
        uc.sendToPlayer();
        kutla(ctx, pl);
    }

    c.scheduleScript(2, davul);
}

function kutla(c, pl)
{
    var name = pl.getName();
    baslik(c, pl, "§6§lTEBRIKLER!", "§eArtik CEO'yu taniyorsun");
    patlama(pl);
    hologram(pl);
    ses(pl, "minecraft:entity.villager.yes", 1.0, 1.0);

    // fanfar: do-mi-sol-DO
    melodi(c, name, [
        [1, "minecraft:block.note.harp", 0.7], [4, "minecraft:block.note.harp", 0.9],
        [7, "minecraft:block.note.harp", 1.05], [10, "minecraft:block.note.harp", 1.4],
        [10, "minecraft:block.note.bell", 1.4], [16, "minecraft:block.note.pling", 1.4]
    ]);

    // konfeti yagmuru
    var n = 0;
    function konfeti(cx)
    {
        var p2 = cx.getServer().getPlayer(name);
        if (!p2) return;
        var q = p2.getPosition();
        parca(p2, "heart", q.x, q.y + 2.5, q.z, 3, 1.2, 0.3, 1.2, 0);
        parca(p2, "note", q.x, q.y + 2.8, q.z, 4, 1.4, 0.4, 1.4, 1);
        parca(p2, "fireworksSpark", q.x, q.y + 3.0, q.z, 10, 1.5, 0.3, 1.5, 0.02);
        parca(p2, "happyVillager", q.x, q.y + 1.0, q.z, 6, 1.0, 0.8, 1.0, 0);
        if (n % 10 === 0) ses(p2, "minecraft:entity.firework.twinkle", 0.8, 1.0 + Math.random() * 0.5);
        n++;
        if (n < 60) cx.scheduleScript(2, konfeti);
    }
    c.scheduleScript(2, konfeti);
}

// =====================================================================
//  HAYIR: wah wah wah + tavuklu firildak roket
// =====================================================================
function kaybet(c, p)
{
    var name = p.getName();
    baslik(c, p, "§c§lKENDIN KAYBETTIN", "§7wah wah wahhh...");
    p.send("§c§lKendin kaybettin.");

    // huzunlu trompet: azalan bas notalar
    melodi(c, name, [
        [1, "minecraft:block.note.bass", 0.9], [9, "minecraft:block.note.bass", 0.84],
        [17, "minecraft:block.note.bass", 0.79], [25, "minecraft:block.note.bass", 0.7],
        [29, "minecraft:block.note.bass", 0.67], [33, "minecraft:block.note.bass", 0.7],
        [37, "minecraft:block.note.bass", 0.67]
    ]);

    // trompetten sonra roket
    c.scheduleScript(46, function (cx)
    {
        var pl = cx.getServer().getPlayer(name);
        if (!pl) return;
        roket(cx, pl);
    });
}

function roket(c, p)
{
    var name = p.getName();
    var hedefY = p.getPosition().y + UCUS_BLOK;
    var sayac = 0;

    ses(p, "minecraft:entity.firework.launch", 1.5, 0.6);
    ses(p, "minecraft:entity.chicken.hurt", 1.0, 0.5);

    function loop(ctx)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var q = pl.getPosition();
        var dy = Math.min(UCUS_HIZ, hedefY - q.y);

        // yukari + kendi etrafinda donme
        komut(ctx, "tp " + name + " ~ ~" + dy.toFixed(2) + " ~ ~40 ~");

        parca(pl, "flame", q.x, q.y, q.z, 10, 0.2, 0.6, 0.2, 0.02);
        parca(pl, "largesmoke", q.x, q.y - 0.5, q.z, 6, 0.25, 0.5, 0.25, 0.01);
        parca(pl, "cloud", q.x, q.y - 1.0, q.z, 3, 0.2, 0.2, 0.2, 0.02);

        if (sayac % 4 === 0) ses(pl, "minecraft:entity.chicken.ambient", 1.0, 0.8 + Math.random() * 0.8);
        if (sayac % 6 === 0)
        {
            var a = "§c§lA" + new Array(2 + Math.floor(sayac / 6)).join("A") + "!";
            komut(ctx, "title " + name + " times 0 10 5");
            komut(ctx, "title " + name + " title " + JSON.stringify({ text: a }));
        }
        sayac++;

        if (q.y + dy < hedefY - 0.01) { ctx.scheduleScript(1, loop); return; }

        parca(pl, "hugeexplosion", q.x, hedefY, q.z, 1, 0, 0, 0, 0);
        parca(pl, "fireworksSpark", q.x, hedefY, q.z, 150, 1.0, 1.0, 1.0, 0.3);
        ses(pl, "minecraft:entity.generic.explode", 1.2, 1.0);
        ses(pl, "minecraft:entity.villager.no", 1.0, 1.0);
        baslik(ctx, pl, "§f§lHoscakal o/", "§7Bir dahaki sefere Evet de");
    }

    c.scheduleScript(1, loop);
}

// =====================================================================
//  UI HANDLER
// =====================================================================
function uiHandler(c)
{
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = String(ctx.getLast() || "");
    var sid = sidOf(c);

    if (last === "evet")
    {
        p.closeUI();
        openEvet(c, p, sid);
    }
    else if (last === "hayir")
    {
        p.closeUI();
        openEminMisin(c, p, sid);
    }
    else if (last === "eminim")
    {
        p.closeUI();
        kaybet(c, p);
    }
    else if (last === "kapat")
    {
        p.closeUI();
    }
}