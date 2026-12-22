// BEKLEME ÇUBUKLARI - Üç yeteneğin bekleme süresini tek satırda, dolan çubuklarla gösterir.
// Kurulum: hiz, kalkan ve can fonksiyonlarını üç ayrı tuşa ya da eşyaya bağla.

var ARALIK = 4;                              // tick
var DILIM = 6;                               // bir çubuktaki parça sayısı

// sure: saniye. yap: yetenek kullanılınca çalışan iş.
var YETENEK = {
    hiz:    { ad: "Hız",    renk: "§b", sure: 8,  yap: function (p) { iksir(p, "speed", 4, 2); } },
    kalkan: { ad: "Kalkan", renk: "§6", sure: 15, yap: function (p) { iksir(p, "resistance", 5, 2); } },
    can:    { ad: "Şifa",   renk: "§a", sure: 20, yap: function (p) { p.setHp(Math.min(p.getMaxHp(), p.getHp() + 8)); } }
};
var SIRA = ["hiz", "kalkan", "can"];

function iksir(p, ad, saniye, seviye) { p.applyPotion(mappet.getPotion(ad), saniye * 20, seviye - 1, false); }

function hiz(c) { kullan(c, "hiz"); }

function kalkan(c) { kullan(c, "kalkan"); }

function can(c) { kullan(c, "can"); }

// Bitiş zamanları gerçek saatle (ms) tutulur: { hiz: 1700000000000, ... }
function oku(ad)
{
    var ham = mappet.get("bekleme." + ad);

    return ham ? JSON.parse(String(ham)) : {};
}

function kullan(c, id)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad), y = YETENEK[id];

    if (s[id] && s[id] > Date.now())
    {
        p.playStaticSound("minecraft:block.note.bass", 0.6, 0.6);
        return;                              // kalan süre zaten çubukta görünüyor
    }

    y.yap(p);
    s[id] = Date.now() + y.sure * 1000;
    mappet.set("bekleme." + ad, JSON.stringify(s));
    p.playStaticSound("minecraft:block.note.pling", 0.6, 1.6);

    // Döngü zaten çalışıyorsa ikincisini başlatma
    if (!mappet.get("bekleme.dongu." + ad)) goster(c, ad);
}

function goster(c, ad)
{
    var p = c.getServer().getPlayer(ad), anahtar = "bekleme.dongu." + ad;

    if (!p) { mappet.set(anahtar, null); return; }

    var s = oku(ad), simdi = Date.now(), parcalar = [], bekleyen = false;

    for (var i = 0; i < SIRA.length; i++)
    {
        var y = YETENEK[SIRA[i]], kalan = (s[SIRA[i]] || 0) - simdi;

        if (kalan > 0) bekleyen = true;

        parcalar.push(cubuk(y, kalan));
    }

    p.sendActionBar(parcalar.join("  "));

    if (!bekleyen) { mappet.set(anahtar, null); return; }    // hepsi hazır: döngü biter, yazı kendiliğinden söner

    mappet.set(anahtar, true);
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { goster(x, ad); });
}

function cubuk(y, kalan)
{
    if (kalan <= 0) return y.renk + "§l" + y.ad + " §fHAZIR";

    var dolu = Math.floor((1 - kalan / (y.sure * 1000)) * DILIM);

    return "§7" + y.ad + " " + y.renk + new Array(dolu + 1).join("|") + "§8" + new Array(DILIM - dolu + 1).join("|")
        + " §f" + (kalan / 1000).toFixed(1);
}
