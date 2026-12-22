// RENK ZEMİNİ - Söylenen renge koş, öteki renkler yok olur. Her turda süre kısalır.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş (oyunu bitirir ve eski zemini geri koyar).
// Arena: altı boş, düz bir zemin. Oyun bu katı boyar, bitince eski bloklar aynen geri gelir.

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var X = -12, Y = 80, Z = -12;                // zeminin en küçük köşesi
var KARO = 8, KARO_BOY = 3;                  // 8x8 karo, her biri 3x3 blok: 24x24 zemin
var DUSUS_Y = 74;                            // bunun altına inen elenir (zemin 4 blok yukarıda olsun)
var CIKIS = [0, 64, 24];                     // elenenlerin gönderildiği yer
var ILK_SURE = 100, EN_KISA = 30, KISALMA = 7;       // renge koşma süresi (tick) ve her turdaki azalma
var BOSLUK = 50;                             // öteki renkler kaç tick yok kalsın
var EN_AZ = 2;                               // başlamak için gereken oyuncu
var BLOK = "minecraft:wool";                 // concrete ve stained_hardened_clay de aynı renk numaralarını kullanır
var RENK = [[14, "KIRMIZI", "§c"], [1, "TURUNCU", "§6"], [4, "SARI", "§e"], [5, "YEŞİL", "§a"], [3, "AÇIK MAVİ", "§b"], [11, "MAVİ", "§9"], [6, "PEMBE", "§d"], [15, "SİYAH", "§8"]];

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("renkzemin.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("renkzemin.oyun", s ? JSON.stringify(s) : null); }

function dunya(c) { return c.getServer().getWorld(BOYUT); }

/* ---- Eski zemini saklama ve geri koyma ---- */

function sakla(c)
{
    var w = dunya(c), boy = KARO * KARO_BOY, blok = [];

    for (var x = 0; x < boy; x++) for (var z = 0; z < boy; z++)
    {
        var b = w.getBlock(X + x, Y, Z + z);

        blok.push(b.getBlockId() + "|" + b.getMeta());
    }

    // Durumlar dünyayla birlikte kaydedilir: oyun yarıda kesilse de eski zemin kaybolmaz
    c.getServer().getStates().setString("renkzemin_eski", JSON.stringify({ boyut: BOYUT, x: X, y: Y, z: Z, boy: boy, blok: blok }));
}

// Kayıt yoksa ya da onarım bittiyse true. Bölge yüklü değilse false döner ve kaydı silmez.
function geriKoy(c)
{
    var st = c.getServer().getStates(), ham = String(st.getString("renkzemin_eski") || "");

    if (ham === "") return true;

    var d = JSON.parse(ham), w = c.getServer().getWorld(d.boyut), hazir = {};

    for (var i = 0; i < d.blok.length; i++)
    {
        var ad = d.blok[i], x = d.x + Math.floor(i / d.boy), z = d.z + i % d.boy;

        if (!hazir[ad]) hazir[ad] = mappet.createBlockState(ad.split("|")[0], Number(ad.split("|")[1]));

        w.setBlock(hazir[ad], x, d.y, z);

        if (!hazir[ad].isAir() && w.getBlock(x, d.y, z).isAir()) return false;
    }

    st.reset("renkzemin_eski");
    return true;
}

/* ---- Oyun ---- */

function icerde(p)
{
    var k = p.getPosition(), boy = KARO * KARO_BOY;

    return p.getDimension() === BOYUT && k.x >= X && k.x < X + boy && k.z >= Z && k.z < Z + boy && k.y > Y && k.y < Y + 10;
}

function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (oku()) { p.send("§eOyun zaten sürüyor. Bitirmek için iptal fonksiyonunu çalıştır."); return; }

    // Önceki oyun yarıda kaldıysa önce onar
    if (!geriKoy(c)) { p.send("§eEski zemin onarılamadı: arenanın yanında dur ve yeniden dene."); return; }

    var liste = c.getServer().getAllPlayers(), s = { oyuncu: [], izleyen: [], tur: 0, karo: [], renk: 0, jeton: String(Math.random()) };

    for (var i = 0; i < liste.size(); i++) if (icerde(liste.get(i))) s.oyuncu.push(String(liste.get(i).getName()));

    if (s.oyuncu.length < EN_AZ) { p.send("§eZeminde en az " + EN_AZ + " oyuncu olmalı."); return; }

    s.izleyen = s.oyuncu.slice();
    sakla(c);
    yeniTur(c, s);
}

function herkese(c, s, is)
{
    for (var i = 0; i < s.izleyen.length; i++)
    {
        var o = c.getServer().getPlayer(s.izleyen[i]);

        if (o) is(o);
    }
}

function baslik(o, ust, alt, sure)
{
    o.sendTitleDurations(0, sure, 4);
    o.sendTitle(ust);
    o.sendSubtitle(alt);
}

// Karoları rastgele boyar. Seçilen renk zeminde kesinlikle vardır, çünkü boyanan bir karodan alınır.
function yeniTur(c, s)
{
    s.tur++;

    for (var i = 0; i < KARO * KARO; i++) s.karo[i] = Math.floor(Math.random() * RENK.length);

    s.renk = s.karo[Math.floor(Math.random() * s.karo.length)];
    yaz(s);
    boya(c, s, -1);

    var r = RENK[s.renk], sure = Math.max(EN_KISA, ILK_SURE - (s.tur - 1) * KISALMA), jeton = s.jeton;

    herkese(c, s, function (o) { baslik(o, r[2] + "§l" + r[1], "§7Tur " + s.tur, 30); });
    bekle(c, jeton, sure, sure);
}

// yalniz -1 ise bütün karoları, değilse yalnızca o rengi boyar; ötekiler hava olur
function boya(c, s, yalniz)
{
    var w = dunya(c), durum = [], hava = mappet.createBlockState("minecraft:air", 0);

    for (var i = 0; i < RENK.length; i++) durum.push(mappet.createBlockState(BLOK, RENK[i][0]));

    for (i = 0; i < s.karo.length; i++)
    {
        if (yalniz === s.karo[i]) continue;                  // doğru renk yerinde kalır

        var x = X + (i % KARO) * KARO_BOY, z = Z + Math.floor(i / KARO) * KARO_BOY, son = KARO_BOY - 1;

        w.fill(yalniz < 0 ? durum[s.karo[i]] : hava, x, Y, z, x + son, Y, z + son);
    }
}

// Kalan süreyi gösteren çubuk; süre bitince öteki renkler düşer
function bekle(c, jeton, kalan, tum)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    if (kalan <= 0)
    {
        boya(c, s, s.renk);
        herkese(c, s, function (o) { o.playStaticSound("minecraft:block.glass.break", 0.8, 0.8); });
        dusenler(c, jeton, BOSLUK);
        return;
    }

    var dolu = Math.ceil(kalan * 10 / tum), r = RENK[s.renk], cubuk = "";

    for (var i = 0; i < 10; i++) cubuk += i < dolu ? "■" : "□";

    herkese(c, s, function (o)
    {
        o.sendActionBar(r[2] + r[1] + " " + cubuk + "  §7Kalan §f" + s.oyuncu.length);
        o.playStaticSound("minecraft:block.note.hat", 0.5, 2 - kalan / tum);
    });

    var adim = Math.min(10, kalan);

    c.scheduleScript(adim - 1, function (x) { bekle(x, jeton, kalan - adim, tum); });
}

// Boşluk süresince 2 tick'te bir bakar: düşen, yere çarpmadan çıkışa alınır
function dusenler(c, jeton, kalan)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;
    if (kalan <= 0) { say(c, jeton); return; }

    s.oyuncu = s.oyuncu.filter(function (ad)
    {
        var o = c.getServer().getPlayer(ad);

        if (o && disarida(o)) { ele(o); return false; }

        return !!o;                          // oyundan çıkan sessizce düşer
    });
    yaz(s);
    c.scheduleScript(1, function (x) { dusenler(x, jeton, kalan - 2); });    // zamanlanmış fonksiyonun içinde 1, 2 tick eder
}

// Düşen, uçan, arenadan çıkan ya da boyut değiştiren elenir
function disarida(o)
{
    var k = o.getPosition(), son = KARO * KARO_BOY + 1;

    return o.getDimension() !== BOYUT || o.isFlying() || k.y < DUSUS_Y || k.x < X - 1 || k.x > X + son || k.z < Z - 1 || k.z > Z + son;
}

function say(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var ayakta = [];

    for (var i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (!o) continue;
        if (disarida(o)) ele(o);
        else ayakta.push(s.oyuncu[i]);
    }

    s.oyuncu = ayakta;

    if (ayakta.length <= 1) { bitir(c, s, ayakta[0]); return; }

    yeniTur(c, s);
}

function ele(o)
{
    if (o.getDimension() === BOYUT)          // başka boyuta geçtiyse yerinden oynatma
    {
        o.setMotion(0, 0, 0);
        o.setFallDistance(0);                // yoksa indiği yerde düşme hasarı alır
        o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);
    }

    baslik(o, "§c§lELENDİN", "", 30);
    o.playStaticSound("minecraft:block.note.bass", 1, 0.6);
}

function bitir(c, s, kazanan)
{
    yaz(null);
    geriKoy(c);

    if (kazanan) c.getServer().getPlayer(kazanan).getStates().add("renkzemin_galibiyet", 1);

    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§e§lBERABERE", kazanan ? "§fkazandı! §7(" + s.tur + " tur)" : "", 60);
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });
}

function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject())) return;

    yaz(null);

    // Oyun yoksa da yarım kalmış kaydı onarır
    if (!geriKoy(c)) c.getSubject().send("§eZemin onarılamadı: arenanın yanında dur ve yeniden çalıştır.");

    if (s) herkese(c, s, function (o) { baslik(o, "§7Oyun iptal edildi", "", 30); });
}
