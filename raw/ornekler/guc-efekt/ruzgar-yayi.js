// ruzgar-yayi.js - Rüzgâr yayı
// Yay gerildiği kadar oyuncuyu ileri fırlatır, ok atmaz
// Bağlama: UseStop -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/ruzgar-yayi.md (oyunda denenmedi)

var AYAR = { tamGerme: 20, hiz: 2.2, koruma: 100 };
var YAY_SURESI = 72000;     // Minecraft'ta yayın en uzun kullanım süresi (tick)

function main(c)
{
    var p = oyuncu(c);

    if (!p || p.isSneaking()) return;       // eğilirken yay normal ok atar

    // duration kalan süredir; geçen süre tam süreden farkıdır
    var gerilen = YAY_SURESI - (Number(c.getValue("duration")) || YAY_SURESI);
    var guc = Math.min(1, gerilen / AYAR.tamGerme);

    if (guc < 0.15) return;

    c.cancel();                             // ok çıkmasın

    var yon = p.getLook(), hiz = AYAR.hiz * guc, m = govde(p);

    p.setMotion(yon.x * hiz, yon.y * hiz * 0.7 + 0.25, yon.z * hiz);
    fx(c.getWorld(), "cloud", m, 20, 0.4, 0.1);
    ses(c.getWorld(), "entity.firework.launch", m, 1, 0.6 + guc * 0.6);

    iz(c, String(p.getName()), 0);
}

function iz(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.koruma) return;

    p.setFallDistance(0);

    if (tick > 5 && p.isOnGround()) return;                         // indi
    if (tick < 15) fx(c.getWorld(), "cloud", p.getPosition(), 2, 0.1, 0.01);

    c.scheduleScript(0, function (ctx) { iz(ctx, ad, tick + 1); });
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
