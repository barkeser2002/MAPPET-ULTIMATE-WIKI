// ==========================================
// Wrath of the New God (Yeni Tanrinin Gazabi) - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: YeniTanriGazabi.js)
// main  -> calistirinca kalkan aninda acilir
// kapat -> aninda durdurur
// OyuncuAdi hasar almaz, vuranin hasari ona geri doner
// ==========================================

var IZINLI_OYUNCU = "OyuncuAdi";
var SCRIPT_ADI = "YeniTanriGazabi.js";

var SURE = 160;          // kalkan suresi (tick, 160 = 8 saniye)
var SALDIRI_MENZIL = 10; // vuranin aranacagi mesafe (blok)
var CARPAN = 1;          // geri donen hasar = vurulan hasar x carpan
var DIRENC = 3;          // direnc seviyesi (3 = hasarin %80'ini keser)
var KALAN_ORAN = 0.2;    // DIRENC 3 iken kalan hasar orani
var GORUNUM_ARALIK = 2;  // gorsellerin kac tickte bir cizilecegi
var DEBUG = 1;           // 1 = hasar algilaninca sohbete yazar, 0 = kapali

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    if (p.getName() !== IZINLI_OYUNCU)
    {
        p.send("[Gazap] Bu komutu kullanma iznin yok.");
        return;
    }

    var d = p.getStates();

    if (d.getNumber("gz_kalkan") === 1)
    {
        p.send("[Gazap] Zaten calisiyor.");
        return;
    }

    var pos = p.getPosition();
    var x = pos.x, y = pos.y, z = pos.z;

    d.setNumber("gz_kalkan", 1);
    d.setNumber("gz_n", 0);
    d.setNumber("gz_son", p.getHp());
    d.setNumber("gz_hata", 0);

    komut(p, "effect @s minecraft:resistance " + Math.ceil(SURE / 20) + " " + DIRENC + " true");

    ses(p, "entity.enderdragon.growl", x, y, z, 6, 0.5);
    ses(p, "block.beacon.activate", x, y, z, 5, 0.5);
    ses(p, "entity.lightning.thunder", x, y, z, 6, 0.8);
    parcacik(p, "hugeexplosion", x, y + 1, z, 0, 0, 0, 1, 1);
    parcacik(p, "totem", x, y + 1, z, 0.5, 1, 0.5, 0.5, 60);

    p.send("\u00a76\u00a7l* YEN\u0130 TANRININ GAZABI!");

    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}

function kapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    p.getStates().setNumber("gz_kalkan", 0);
    komut(p, "effect @s minecraft:resistance 0");
    p.send("[Gazap] Durduruldu.");
}

// ---------- Yardimcilar ----------

function sayi(n)
{
    return (Math.round(n * 100) / 100).toString().replace(",", ".");
}

function komut(p, k)
{
    try
    {
        p.executeCommand(k);
    }
    catch (e)
    {
        var d = p.getStates();

        if (d.getNumber("gz_hata") !== 1)
        {
            d.setNumber("gz_hata", 1);
            p.send("[Gazap] Komut hatasi: " + e);
        }
    }
}

function nokta(p, x, y, z, renk)
{
    komut(p, "particle reddust " + sayi(x) + " " + sayi(y) + " " + sayi(z) + " " + renk + " 1 0 force");
}

function parcacik(p, tur, x, y, z, dx, dy, dz, hiz, adet)
{
    komut(p, "particle " + tur + " " + sayi(x) + " " + sayi(y) + " " + sayi(z) + " " + dx + " " + dy + " " + dz + " " + hiz + " " + adet + " force");
}

function ses(p, isim, x, y, z, siddet, perde)
{
    komut(p, "playsound " + isim + " master @a " + sayi(x) + " " + sayi(y) + " " + sayi(z) + " " + siddet + " " + perde);
}

// Sana en yakin rakip (kendin, esya, xp kuresi, zirh aski haric)
function vuran()
{
    return "@e[r=" + SALDIRI_MENZIL + ",c=1,name=!" + IZINLI_OYUNCU + ",type=!Item,type=!XPOrb,type=!ArmorStand]";
}

// ---------- Gorsel efektler ----------

function kalkanCiz(p, x, y, z, n)
{
    var i, a, h;

    for (h = 0; h < 3; h++)
    {
        for (i = 0; i < 8; i++)
        {
            a = i * Math.PI / 4 + n * 0.25 * (h % 2 === 0 ? 1 : -1);
            nokta(p, x + Math.cos(a) * 1.3, y + 0.2 + h * 0.8, z + Math.sin(a) * 1.3, "1 0.8 0.15");
        }
    }

    parcacik(p, "flame", x, y + 1, z, 0.4, 0.8, 0.4, 0.02, 3);
}

function sokDalgasi(p, x, y, z)
{
    var i, a, r;

    for (r = 2; r <= 8; r += 3)
    {
        for (i = 0; i < 12; i++)
        {
            a = i * Math.PI / 6;
            nokta(p, x + Math.cos(a) * r, y + 0.3, z + Math.sin(a) * r, "1 1 0.6");
        }
    }

    parcacik(p, "crit", x, y + 1, z, 2, 1, 2, 0.3, 40);
    ses(p, "entity.lightning.impact", x, y, z, 3, 1.4);
}

// ---------- Hasar yansitma ----------

// Her vurus aninda vurana geri gider.
// instant_damage: 6 * 2^seviye can (seviye 0 = 6, 1 = 12, 2 = 24 ...)
function yansit(p, hasar, x, y, z)
{
    var seviye = Math.round(Math.log(hasar / 6) / Math.LN2);

    if (seviye < 0) { seviye = 0; }
    if (seviye > 4) { seviye = 4; }

    komut(p, "effect " + vuran() + " minecraft:instant_damage 1 " + seviye + " true");
    sokDalgasi(p, x, y, z);
}

// ---------- Ana dongu ----------

function izle(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    var d = p.getStates();

    if (d.getNumber("gz_kalkan") !== 1) { return; }

    var hp = p.getHp();

    if (hp <= 0)
    {
        d.setNumber("gz_kalkan", 0);
        return;
    }

    var pos = p.getPosition();
    var x = pos.x, y = pos.y, z = pos.z;
    var n = d.getNumber("gz_n");
    var son = d.getNumber("gz_son");

    if (hp < son - 0.05)
    {
        // Hasar alindi: cani aninda geri doldur, hasari vurana yolla
        var alinan = son - hp;
        var orijinal = (alinan / KALAN_ORAN) * CARPAN;

        p.setHp(son);

        if (DEBUG === 1)
        {
            p.send("\u00a77[Gazap] Hasar algilandi: " + sayi(alinan) + " -> vurana " + sayi(orijinal));
        }

        yansit(p, orijinal, x, y, z);
    }
    else
    {
        d.setNumber("gz_son", hp);
    }

    if (n % GORUNUM_ARALIK === 0)
    {
        kalkanCiz(p, x, y, z, n);
    }

    if (n >= SURE)
    {
        d.setNumber("gz_kalkan", 0);
        komut(p, "effect @s minecraft:resistance 0");
        ses(p, "block.beacon.deactivate", x, y, z, 4, 0.6);
        parcacik(p, "largesmoke", x, y + 1, z, 1, 1, 1, 0.05, 20);
        p.send("\u00a76* Gazap diner...");
        return;
    }

    d.setNumber("gz_n", n + 1);
    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}