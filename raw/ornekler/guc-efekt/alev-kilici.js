// alev-kilici.js - Alev kılıcı
// Vurduğunu yakar, her dördüncü vuruş çevreye alev patlaması yapar
// Bağlama: AttackEntity -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/alev-kilici.md (oyunda denenmedi)

var AYAR = { yakma: 4, patlamaVurus: 4, yaricap: 3.5, hasar: 5, pencere: 6, ara: 400 };

var SAYAC = {};         // oyuncu adı -> { sayi, zaman }
var ICERIDE = false;    // patlamanın hasarı scripti yeniden çağırmasın

function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();     // vuruşta roller terstir

    if (ICERIDE || !vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var ad = String(vuran.getName()), simdi = Date.now();
    var kayit = SAYAC[ad];

    if (!kayit || simdi - kayit.zaman > AYAR.pencere * 1000) kayit = SAYAC[ad] = { sayi: 0, zaman: 0 };

    kurban.setBurning(AYAR.yakma);
    fx(c.getWorld(), "flame", govde(kurban), 12, 0.3, 0.04);

    if (simdi - kayit.zaman < AYAR.ara) return;     // aynı savurmanın yan hedefleri yanar ama sayılmaz

    kayit.sayi++;
    kayit.zaman = simdi;

    if (kayit.sayi < AYAR.patlamaVurus)
    {
        vuran.sendActionBar("§6Alev: §e" + kayit.sayi + "/" + AYAR.patlamaVurus);
        return;
    }

    kayit.sayi = 0;
    vuran.sendActionBar("§c§lALEV PATLAMASI");
    patlat(c.getWorld(), vuran, kurban);
}

function patlat(w, vuran, kurban)
{
    var m = govde(kurban);
    var liste = canlilar(w, m, AYAR.yaricap, vuran);

    fx(w, "lava", m, 15, 0.6, 0);
    fx(w, "largeexplode", m, 3, 0.8, 0);
    halka(w, "flame", m, AYAR.yaricap, 36, 0);
    ses(w, "entity.generic.explode", m, 1, 1.3);

    ICERIDE = true;

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i].isSame(kurban)) continue;      // asıl vuruşun hasarını zaten aldı

        liste[i].damageAs(vuran, AYAR.hasar);
        liste[i].setBurning(AYAR.yakma);
        savur(liste[i], m, 0.5, 0.35);
    }

    ICERIDE = false;
}

// ---- Ortak yardımcılar ----

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
}

// Vurulabilir mi: canlı, kullanan değil, yaratıcı ya da izleyici modda değil
function hedefMi(e, p)
{
    if (!e || !e.isLivingBase() || e.isSame(p) || e.getHp() <= 0) return false;
    if (!e.isPlayer()) return true;

    return e.getGameMode() !== 1 && e.getGameMode() !== 3;
}

// m noktasının r blok çevresindeki hedefler (JavaScript dizisi)
function canlilar(w, m, r, p)
{
    var liste = w.getEntities(m.x, m.y, m.z, r), sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        if (hedefMi(liste.get(i), p)) sonuc.push(liste.get(i));
    }

    return sonuc;
}

// Varlığı m noktasından uzağa iter
function savur(e, m, guc, yukari)
{
    var pos = e.getPosition();
    var dx = pos.x - m.x, dz = pos.z - m.z;
    var uz = Math.sqrt(dx * dx + dz * dz) || 1;

    e.addMotion(dx / uz * guc, yukari, dz / uz * guc);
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

// Yatay halka: m merkezinde, r yarıçapında, adet noktalı
function halka(w, tur, m, r, adet, aci)
{
    for (var i = 0; i < adet; i++)
    {
        var a = aci + i / adet * Math.PI * 2;

        nokta(w, tur, { x: m.x + Math.cos(a) * r, y: m.y, z: m.z + Math.sin(a) * r });
    }
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
