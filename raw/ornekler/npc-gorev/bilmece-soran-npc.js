/*
 * bilmece-soran-npc.js
 * Bilmece sorar, cevabı sohbetten okur. Üç yanlışta ya da süre bitince bilmece kapanır.
 *
 * Bağlama:
 *   NPC etkileşim tetikleyicisi                              -> fonksiyon "tikla"
 *   Genel tetikleyiciler > Oyuncu: sohbet mesajı             -> fonksiyon "sohbet"
 */

var AD = "Taş Sfenks";
var HAK = 3;
var SURE_SN = 60;
var UZAKLIK = 12;                       // cevap verirken NPC'ye en çok bu kadar uzak olabilir

// cevap: kabul edilen bütün yazımlar, küçük harfle
var BILMECELER = [
    { soru: "Ayağı yok yürür, ağzı yok konuşur, yatağı var uyumaz.", cevap: ["nehir", "ırmak", "dere", "akarsu"], ipucu: "Denize varınca durur." },
    { soru: "Çarşıdan aldım bir tane, eve geldim bin tane.", cevap: ["nar"], ipucu: "Kırmızıdır, ağaçta yetişir." },
    { soru: "Ben giderim o gider, güneş batar o gider.", cevap: ["gölge", "gölgem"], ipucu: "Ayağının dibine bak." }
];

function tikla(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var sira = st.getNumber("bilmece.sira");
    var acik = oku(p);

    if (sira >= BILMECELER.length) { soyle(p, "Bütün bilmecelerimi çözdün, bilge yolcu."); return; }
    if (acik && Date.now() < acik.bitis) { soyle(p, BILMECELER[sira].soru + " §8(cevabı sohbete yaz)"); return; }

    var y = npc.getPosition();

    mappet.set("bilmece." + p.getName(), JSON.stringify({ bitis: Date.now() + SURE_SN * 1000, hak: HAK, x: y.x, y: y.y, z: y.z }));
    soyle(p, BILMECELER[sira].soru);
    p.send("§7Cevabını sohbete yaz. " + HAK + " hakkın ve " + SURE_SN + " saniyen var.");
}

function sohbet(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var o = oku(p);

    if (!o) return;                                         // bu oyuncunun açık bilmecesi yok

    var y = p.getPosition();
    var dx = y.x - o.x, dy = y.y - o.y, dz = y.z - o.z;

    if (Date.now() > o.bitis || dx * dx + dy * dy + dz * dz > UZAKLIK * UZAKLIK)
    {
        kapat(p);                                           // uzaklaştı ya da süresi doldu: mesaj normal gitsin
        p.send("§7Bilmece yarım kaldı.");
        return;
    }

    var st = p.getStates();
    var b = BILMECELER[st.getNumber("bilmece.sira")];
    var yanit = sadelestir(c.getValue("message"));

    c.cancel();                                             // cevap başkalarına görünmez

    for (var i = 0; i < b.cevap.length; i++)
    {
        if (sadelestir(b.cevap[i]) !== yanit) continue;

        kapat(p);
        st.add("bilmece.sira", 1);
        p.addXp(30);
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
        soyle(p, "§aDoğru! §fSıradakine hazır olunca bana dokun.");
        return;
    }

    o.hak--;

    if (o.hak <= 0)
    {
        kapat(p);
        soyle(p, "§cYanlış. Hakkın bitti, düşün de öyle gel.");
        return;
    }

    mappet.set("bilmece." + p.getName(), JSON.stringify(o));
    soyle(p, "§cYanlış. §f" + (o.hak === 1 ? "Son hakkın. İpucu: " + b.ipucu : o.hak + " hakkın kaldı."));
}

// "  Gölge! " -> "golge": büyük harf, Türkçe harf, noktalama ve boşluk farkı silinir
function sadelestir(metin)
{
    var kaynak = "çğıöşüâîû", hedef = "cgiosuaiu", sonuc = "";
    var s = String(metin).replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();

    for (var i = 0; i < s.length; i++)
    {
        var h = s.charAt(i), yer = kaynak.indexOf(h);

        if (yer >= 0) h = hedef.charAt(yer);
        if ((h >= "a" && h <= "z") || (h >= "0" && h <= "9")) sonuc += h;
    }

    return sonuc;
}

function oku(p)
{
    var ham = mappet.get("bilmece." + p.getName());

    return ham ? JSON.parse(String(ham)) : null;
}

function kapat(p)
{
    mappet.set("bilmece." + p.getName(), "");
}

function soyle(p, metin)
{
    p.send("§e[" + AD + "] §f" + metin);
}
