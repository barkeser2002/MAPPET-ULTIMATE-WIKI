// can-emen-kilic.js - Can emen kılıç
// Vuruş hasarının bir kısmını cana çevirir, canın azken daha çok emer
// Bağlama: AttackEntity -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/can-emen-kilic.md (oyunda denenmedi)

var AYAR = { oran: 0.25, enCok: 4, azCan: 0.3, ara: 400 };
var KIRMIZI = [0.8, 0.02, 0.05];

var SON = {};       // oyuncu adı -> son emme zamanı

function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();

    if (!vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var ad = String(vuran.getName()), simdi = Date.now();

    if (simdi - (SON[ad] || 0) < AYAR.ara) return;

    var hasar = Number(c.getValue("damage")) || 0;
    var can = vuran.getHp(), tam = vuran.getMaxHp();
    var oran = can / tam < AYAR.azCan ? AYAR.oran * 2 : AYAR.oran;
    var kazanc = Math.min(AYAR.enCok, tam - can, hasar * oran);

    if (kazanc <= 0) return;

    SON[ad] = simdi;
    vuran.setHp(can + kazanc);
    vuran.sendActionBar("§4❤ §c+" + (kazanc / 2).toFixed(1) + " kalp");

    akis(c, kurban, vuran, 0);
}

// Kurbandan vurana doğru dört adımda ilerleyen iz
function akis(c, kurban, vuran, adim)
{
    if (adim >= 4) return;

    var a = govde(kurban), b = govde(vuran), w = c.getWorld();
    var bas = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, adim / 4);
    var son = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, (adim + 1) / 4);

    cizgi(w, KIRMIZI, bas, son, 0.15);

    if (adim === 3) fx(w, "heart", { x: b.x, y: b.y + 1, z: b.z }, 2, 0.3, 0);

    c.scheduleScript(0, function (ctx) { akis(ctx, kurban, vuran, adim + 1); });
}

// ---- Ortak yardımcılar ----

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
}

// a noktasından yon yönünde d blok ilerisi
function ileri(a, yon, d)
{
    return { x: a.x + yon.x * d, y: a.y + yon.y * d, z: a.z + yon.z * d };
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Vurulabilir mi: canlı, kullanan değil, yaratıcı ya da izleyici modda değil
function hedefMi(e, p)
{
    if (!e || !e.isLivingBase() || e.isSame(p) || e.getHp() <= 0) return false;
    if (!e.isPlayer()) return true;

    return e.getGameMode() !== 1 && e.getGameMode() !== 3;
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}

// Tek renkli nokta. renk = [kırmızı, yeşil, mavi], 0 ile 1 arası
function toz(w, m, renk)
{
    var tur = mappet.getParticleType("reddust");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, Math.max(0.001, renk[0]), renk[1], renk[2], 1);
}

// Tek nokta: tur bir dizi ise renkli toz, dizgi ise o adlı parçacık
function nokta(w, tur, m)
{
    if (typeof tur === "string") fx(w, tur, m, 1, 0, 0);
    else toz(w, m, tur);
}

// a ile b arasına adım aralığıyla nokta dizer
function cizgi(w, tur, a, b, adim)
{
    var n = Math.min(120, Math.max(1, Math.ceil(uzaklik(a, b) / adim)));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n;

        nokta(w, tur, { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t });
    }
}
