// HEDEF BİLGİSİ - Baktığın varlığın adını ve can çubuğunu aksiyon çubuğunda gösterir.
// Kurulum: main fonksiyonunu bir tuşa bağla (aç/kapa).

var MENZIL = 24;                             // blok
var ARALIK = 4;                              // tick
var UZUNLUK = 20;                            // can çubuğundaki çizgi sayısı
var BEKLET = 5;                              // bakış ayrılınca kaç tur daha gösterilsin

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), anahtar = "hedefbilgi." + ad;

    if (mappet.get(anahtar)) { mappet.set(anahtar, null); p.sendActionBar(""); p.send("§7Hedef bilgisi kapandı."); return; }

    var jeton = String(Math.random());

    mappet.set(anahtar, jeton);              // geçici bellek: sunucu kapanınca kendiliğinden kapalı başlar
    p.send("§aHedef bilgisi açık. Bir varlığa bak.");
    dongu(c, ad, jeton, "", 0);
}

function dongu(c, ad, jeton, sonYazi, kalan)
{
    var p = c.getServer().getPlayer(ad);

    if (String(mappet.get("hedefbilgi." + ad)) !== jeton) return;
    if (!p) { mappet.set("hedefbilgi." + ad, null); return; }        // oyundan çıktı: kapalı say

    var iz = p.rayTrace(MENZIL);
    var v = iz && iz.isEntity() ? iz.getEntity() : null;

    if (v && v.isLivingBase()) { sonYazi = bilgi(v); kalan = BEKLET; }
    else kalan--;

    if (kalan > 0) p.sendActionBar(sonYazi);
    else if (kalan === 0) p.sendActionBar("");               // bir kez temizle, sonra hiçbir şey yollama

    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton, sonYazi, Math.max(kalan, -1)); });
}

function bilgi(v)
{
    var can = Math.max(0, v.getHp()), enCok = Math.max(1, v.getMaxHp());
    var oran = Math.min(1, can / enCok), dolu = Math.ceil(oran * UZUNLUK);
    var renk = oran > 0.6 ? "§a" : (oran > 0.3 ? "§e" : "§c");
    var cubuk = renk + new Array(dolu + 1).join("|") + "§8" + new Array(UZUNLUK - dolu + 1).join("|");

    return (v.isPlayer() ? "§b" : "§f") + v.getName() + " " + cubuk + " §7" + Math.ceil(can) + "/" + Math.ceil(enCok);
}
