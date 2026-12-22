// ==========================================
// Bas Egdir - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: BasEgdir.js)
// main  -> 30 blok icindekiler OyuncuAdi'ya doner, basini yere egip diz coker
//          (tekrar calistirinca kapanir)
// kapat -> aninda durdurur
// ==========================================

var IZINLI_OYUNCU = "OyuncuAdi";
var SCRIPT_ADI = "BasEgdir.js";

var YARICAP = 30;         // etki alani (blok)
var SURE = 200;           // sure (tick, 20 = 1 saniye). 0 = sen kapatana kadar
var BAS_ACI = 75;         // bas ne kadar egilsin (90 = tam yere, 0 = duz)
var ARTIS = 6;            // her tickte kac derece egilsin (yavas egilme icin kucult)
var DONDUR = 1;           // 1 = egilirken yerinde dondurur (yavaslik), 0 = kapali
var GORUNUM_ARALIK = 4;   // gorsel cizim araligi (lag olursa artir)
var DEBUG = 1;            // 1 = kac hedef bulundugunu bir kez yazar

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    if (p.getName() !== IZINLI_OYUNCU)
    {
        p.send("[Bas] Bu komutu kullanma iznin yok.");
        return;
    }

    var d = p.getStates();

    if (d.getNumber("be_aktif") === 1)
    {
        d.setNumber("be_aktif", 0);
        p.send("\u00a77[Bas] Kapat\u0131ld\u0131.");
        return;
    }

    d.setNumber("be_aktif", 1);
    d.setNumber("be_n", 0);
    d.setNumber("be_hata", 0);

    p.send("\u00a75* Herkes ba\u015f e\u011fecek.");

    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}

function kapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    p.getStates().setNumber("be_aktif", 0);
    p.send("[Bas] Durduruldu.");
}

// ---------- Yardimcilar ----------

function sayi(n)
{
    return (Math.round(n * 100) / 100).toString().replace(",", ".");
}

function hata(p, mesaj)
{
    var d = p.getStates();

    if (d.getNumber("be_hata") !== 1)
    {
        d.setNumber("be_hata", 1);
        p.send("[Bas] " + mesaj);
    }
}

function komut(p, k)
{
    try
    {
        p.executeCommand(k);
    }
    catch (e)
    {
        hata(p, "Komut hatasi: " + e);
    }
}

function nokta(p, x, y, z, renk)
{
    komut(p, "particle reddust " + sayi(x) + " " + sayi(y) + " " + sayi(z) + " " + renk + " 1 0 force");
}

function ses(p, isim, x, y, z, siddet, perde)
{
    komut(p, "playsound " + isim + " master @a " + sayi(x) + " " + sayi(y) + " " + sayi(z) + " " + siddet + " " + perde);
}

function hedefBul(c, p, x, y, z)
{
    var liste = null;

    try
    {
        liste = p.getWorld().getEntities(x, y, z, YARICAP);
    }
    catch (e1)
    {
        liste = null;
    }

    if (!liste)
    {
        try
        {
            liste = c.getServer().getEntities("@e[x=" + Math.floor(x) + ",y=" + Math.floor(y) + ",z=" + Math.floor(z) + ",r=" + YARICAP + "]");
        }
        catch (e2)
        {
            liste = null;
        }
    }

    if (!liste)
    {
        hata(p, "Hedefler bulunamadi (getEntities calismadi).");
        return [];
    }

    var out = [];
    var say = (liste.length !== undefined) ? liste.length : liste.size();

    for (var i = 0; i < say; i++)
    {
        out.push((liste.length !== undefined) ? liste[i] : liste.get(i));
    }

    return out;
}

function gecerliMi(p, e)
{
    try
    {
        if (e.isPlayer() && e.getName() === IZINLI_OYUNCU) { return false; }
    }
    catch (e1) {}

    try
    {
        if (!e.isPlayer() && !e.isMob()) { return false; }
    }
    catch (e2) {}

    return true;
}

function cevir(p, e, yaw, pitch)
{
    var uid = null;

    try
    {
        uid = e.getUniqueId();
    }
    catch (e1)
    {
        uid = null;
    }

    if (uid)
    {
        komut(p, "execute " + uid + " ~ ~ ~ tp @s ~ ~ ~ " + sayi(yaw) + " " + sayi(pitch));

        if (DONDUR === 1)
        {
            komut(p, "effect " + uid + " minecraft:slowness 2 6 true");
        }

        return;
    }

    try
    {
        e.setRotations(pitch, yaw, yaw);
    }
    catch (e2)
    {
        hata(p, "Bas cevrilemedi: " + e2);
    }
}

// ---------- Ana dongu ----------

function izle(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    var d = p.getStates();

    if (d.getNumber("be_aktif") !== 1) { return; }

    var n = d.getNumber("be_n");
    var pos = p.getPosition();
    var ax = pos.x, az = pos.z;

    // Bas yavas yavas egilir
    var pitch = Math.min(BAS_ACI, n * ARTIS);

    if (n === 0)
    {
        ses(p, "entity.wither.spawn", pos.x, pos.y, pos.z, 6, 0.5);
        ses(p, "block.portal.trigger", pos.x, pos.y, pos.z, 4, 0.5);
    }

    var hedefler = hedefBul(c, p, pos.x, pos.y, pos.z);
    var sayac = 0;

    for (var i = 0; i < hedefler.length; i++)
    {
        var e = hedefler[i];

        if (!gecerliMi(p, e)) { continue; }

        var ep = e.getPosition();
        var dx = ax - ep.x;
        var dz = az - ep.z;
        var yaw = Math.atan2(-dx, dz) * 180 / Math.PI;

        cevir(p, e, yaw, pitch);
        sayac++;
    }

    if (DEBUG === 1 && n === 1)
    {
        p.send("\u00a77[Bas] " + sayac + " hedef bulundu.");
    }

    // Gorsel: etrafinda donen mor-siyah halka
    if (n % GORUNUM_ARALIK === 0)
    {
        for (var k = 0; k < 8; k++)
        {
            var a = k * Math.PI / 4 + n * 0.2;
            nokta(p, pos.x + Math.cos(a) * 1.4, pos.y + 1.0, pos.z + Math.sin(a) * 1.4, (k % 2 === 0) ? "0.001 0.001 0.001" : "0.5 0.001 0.8");
        }
    }

    if (SURE > 0 && n >= SURE)
    {
        d.setNumber("be_aktif", 0);
        p.send("\u00a77[Bas] Bitti.");
        return;
    }

    d.setNumber("be_n", n + 1);
    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}