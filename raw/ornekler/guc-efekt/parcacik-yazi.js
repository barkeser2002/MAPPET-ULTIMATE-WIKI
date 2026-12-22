// parcacik-yazi.js - Parçacık yazısı
// Havaya renkli noktalarla yazı yazar; harfler scriptin içindeki yazı tipinden gelir
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/parcacik-yazi.md (oyunda denenmedi)

var AYAR = { aralik: 0.14, uzak: 5, sure: 120, enCok: 14, renk1: [1, 0.35, 0.05], renk2: [1, 0.95, 0.2] };

// Her harf 5 satır, her satır 5 bitlik bir sayı: 14 = 01110, 17 = 10001
var HARFLER = {
    A: [14, 17, 31, 17, 17], B: [30, 17, 30, 17, 30], C: [15, 16, 16, 16, 15], D: [30, 17, 17, 17, 30],
    E: [31, 16, 30, 16, 31], F: [31, 16, 30, 16, 16], G: [15, 16, 19, 17, 15], H: [17, 17, 31, 17, 17],
    I: [14, 4, 4, 4, 14], J: [7, 2, 2, 18, 12], K: [17, 18, 28, 18, 17], L: [16, 16, 16, 16, 31],
    M: [17, 27, 21, 17, 17], N: [17, 25, 21, 19, 17], O: [14, 17, 17, 17, 14], P: [30, 17, 30, 16, 16],
    Q: [14, 17, 21, 18, 13], R: [30, 17, 30, 18, 17], S: [15, 16, 14, 1, 30], T: [31, 4, 4, 4, 4],
    U: [17, 17, 17, 17, 14], V: [17, 17, 17, 10, 4], W: [17, 17, 21, 27, 17], X: [17, 10, 4, 10, 17],
    Y: [17, 10, 4, 4, 4], Z: [31, 2, 4, 8, 31], "!": [4, 4, 4, 0, 4], "?": [14, 17, 6, 0, 4],
    "0": [14, 19, 21, 25, 14], "1": [4, 12, 4, 4, 14], "2": [30, 1, 14, 16, 31], "3": [30, 1, 14, 1, 30],
    "4": [18, 18, 31, 2, 2], "5": [31, 16, 30, 1, 30], "6": [14, 16, 30, 17, 14], "7": [31, 1, 2, 4, 4],
    "8": [14, 17, 14, 17, 14], "9": [14, 17, 15, 1, 14]
};

var TURKCE = { "Ç": "C", "Ğ": "G", "İ": "I", "Ö": "O", "Ş": "S", "Ü": "U", "ç": "C", "ğ": "G", "ı": "I", "ö": "O", "ş": "S", "ü": "U" };

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var metin = sadelestir(String(c.getValue("yazi") || p.getName()));
    var noktalar = diz(metin);

    if (noktalar.length === 0) return;

    // yazı düzlemi: bakışa dik yatay eksen ve dünyanın dikey ekseni
    var yaw = p.getYaw() * Math.PI / 180, g = goz(p);
    var d = {
        x: g.x - Math.sin(yaw) * AYAR.uzak, y: g.y + 0.6, z: g.z + Math.cos(yaw) * AYAR.uzak,
        sagX: -Math.cos(yaw), sagZ: -Math.sin(yaw), boy: metin.length * 6
    };

    ses(p.getWorld(), "entity.experience_orb.pickup", d, 0.6, 0.7);
    ciz(c, noktalar, d, 0);
}

function sadelestir(metin)
{
    var sonuc = "";

    for (var i = 0; i < metin.length && i < AYAR.enCok; i++)
    {
        var h = metin.charAt(i);

        sonuc += TURKCE[h] || h.toUpperCase();
    }

    return sonuc;
}

// Metni nokta listesine çevirir: s sütun, y satır
function diz(metin)
{
    var liste = [];

    for (var i = 0; i < metin.length; i++)
    {
        var harf = HARFLER[metin.charAt(i)];

        if (!harf) continue;                // boşluk ya da bilinmeyen harf: yalnızca yer kaplar

        for (var y = 0; y < 5; y++)
        {
            for (var bit = 0; bit < 5; bit++)
            {
                if (harf[y] & (16 >> bit)) liste.push({ s: i * 6 + bit, y: y });
            }
        }
    }

    return liste;
}

function ciz(c, noktalar, d, tick)
{
    if (tick >= d.boy / 0.9 + AYAR.sure) return;        // yazılma süresi + kalma süresi

    var w = c.getWorld(), acilan = tick * 0.9;          // soldan sağa açılma

    for (var i = 0; i < noktalar.length; i++)
    {
        var n = noktalar[i];

        if (n.s > acilan) continue;

        var u = (n.s - d.boy / 2) * AYAR.aralik, t = n.s / d.boy;

        toz(w, { x: d.x + d.sagX * u, y: d.y + (4 - n.y) * AYAR.aralik, z: d.z + d.sagZ * u }, [
            AYAR.renk1[0] + (AYAR.renk2[0] - AYAR.renk1[0]) * t,
            AYAR.renk1[1] + (AYAR.renk2[1] - AYAR.renk1[1]) * t,
            AYAR.renk1[2] + (AYAR.renk2[2] - AYAR.renk1[2]) * t
        ]);
    }

    c.scheduleScript(3, function (ctx) { ciz(ctx, noktalar, d, tick + 4); });
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Oyuncunun göz noktası
function goz(p)
{
    var pos = p.getPosition();

    return { x: pos.x, y: pos.y + p.getEyeHeight(), z: pos.z };
}

// Tek renkli nokta. renk = [kırmızı, yeşil, mavi], 0 ile 1 arası
function toz(w, m, renk)
{
    var tur = mappet.getParticleType("reddust");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, Math.max(0.001, renk[0]), renk[1], renk[2], 1);
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
