/*
 * itibar-sistemi.js
 * Öldürülen NPC'nin fraksiyonuna göre bütün fraksiyonlardaki puanı değiştiren itibar sistemi.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Varlık: öldü                          -> fonksiyon "olum"
 *   Genel tetikleyiciler > Oyuncu: giriş yaptı                   -> fonksiyon "giris"
 *   Bir NPC'nin NPC etkileşim tetikleyicisi (isteğe bağlı)       -> fonksiyon "menu"
 *
 * Puan "factions.<kimlik>" state'inde durur. NPC'lerin oyuncuya tutumunu Mappet bu puandan
 * kendisi çıkarır: panelin varsayılan eşikleriyle 100 altı saldırgan, 200 altı pasif, 1000 altı dost.
 * Oyuncu dost olduğu fraksiyonun NPC'lerine vuramaz.
 */

// baslangic: ilk girişte yazılan puan. olunce: bu fraksiyondan biri ölünce değişen puanlar.
var FRAKSIYONLAR = {
    sehir:  { ad: "Şehir Muhafızları", renk: "§9", baslangic: 150, olunce: { sehir: -40, haydut: 15 } },
    haydut: { ad: "Kızıl Haydutlar",   renk: "§c", baslangic: 50,  olunce: { haydut: -10, sehir: 8 } },
    tuccar: { ad: "Tüccarlar Loncası", renk: "§e", baslangic: 150, olunce: { tuccar: -80, sehir: -20, haydut: 10 } }
};

var KADEMELER = [
    { puan: 0,   ad: "§4Düşman" },
    { puan: 100, ad: "§6Şüpheli" },
    { puan: 200, ad: "§fTanıdık" },
    { puan: 400, ad: "§aDost" },
    { puan: 700, ad: "§bKahraman" }
];
var EN_COK = 999;                                       // 1000 ve üstü varsayılan eşiklerin dışındadır

// Puanı hiç yazılmamış oyuncuda Mappet "baslangic" değerini bilemez, o yüzden ilk girişte yazılır
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    for (var id in FRAKSIYONLAR) p.getStates().setNumber("factions." + id, puan(p, id));
}

function olum(c)
{
    var olen = c.getSubject(), vuran = c.getObject();

    if (!olen || !olen.isNPC() || !vuran || !vuran.isPlayer()) return;

    var f = FRAKSIYONLAR[String(olen.getFaction())];

    if (!f) return;

    for (var id in f.olunce) degistir(vuran, id, f.olunce[id]);
}

function puan(p, id)
{
    var st = p.getStates(), anahtar = "factions." + id;

    return st.has(anahtar) ? st.getNumber(anahtar) : FRAKSIYONLAR[id].baslangic;
}

function degistir(p, id, fark)
{
    var f = FRAKSIYONLAR[id];
    var once = puan(p, id);
    var simdi = Math.max(0, Math.min(EN_COK, once + fark));

    p.getStates().setNumber("factions." + id, simdi);
    p.send("§8» " + f.renk + f.ad + " " + (fark > 0 ? "§a+" : "§c") + fark);

    if (kademe(once) === kademe(simdi)) return;

    p.sendTitleDurations(5, 40, 15);
    p.sendTitle(kademe(simdi).ad);
    p.sendSubtitle(f.renk + f.ad);
    p.playStaticSound(simdi > once ? "minecraft:entity.player.levelup" : "minecraft:entity.wither.ambient", 0.6, 1);
}

function kademe(puan)
{
    var sonuc = KADEMELER[0];

    for (var i = 0; i < KADEMELER.length; i++) if (puan >= KADEMELER[i].puan) sonuc = KADEMELER[i];

    return sonuc;
}

function menu(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var ui = mappet.createUI().background();              // buton yok, handler da gerekmez
    var g = ui.graphics(), y = 28;

    g.rx(0.5, -120).ry(0.5, -70).wh(240, 140);
    g.rect(0, 0, 240, 140, 0xe8141a22);
    g.text("§lİtibarın", 120, 12, 0xffffff, 0.5, 0.5);

    for (var id in FRAKSIYONLAR)
    {
        var n = puan(p, id);

        g.text(FRAKSIYONLAR[id].renk + FRAKSIYONLAR[id].ad, 12, y, 0xffffff);
        g.text(kademe(n).ad + " §8" + n, 228, y, 0xffffff, 1, 0);
        g.rect(12, y + 12, 216, 5, 0xff0a0d12);
        g.rect(12, y + 12, Math.floor(216 * n / EN_COK), 5, n < 100 ? 0xffc62828 : (n < 200 ? 0xfff9a825 : 0xff2e7d32));
        y += 34;
    }

    p.openUI(ui);
}
