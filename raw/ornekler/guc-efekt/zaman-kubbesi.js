// zaman-kubbesi.js - Zaman kubbesi
// Kubbenin içinde canlılar ağırlaşır, oklar havada asılı kalıp sonra yoluna devam eder
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/zaman-kubbesi.md (oyunda denenmedi)

var AYAR = { yaricap: 6, sure: 6, yavaslik: 4, bekleme: 30 };
var CAM = [0.5, 0.75, 1], SAAT = [1, 0.9, 0.5];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "kubbe_bekleme", AYAR.bekleme)) return;

    var pos = p.getPosition();

    ses(p.getWorld(), "block.end_portal.spawn", pos, 0.5, 1.8);
    dongu(c, String(p.getName()), { x: pos.x, y: pos.y, z: pos.z }, {}, 0);
}

function dongu(c, ad, m, asili, tick)
{
    var w = c.getWorld(), p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.sure * 20)
    {
        birak(w, m, asili);
        return;
    }

    var liste = w.getEntities(m.x, m.y, m.z, AYAR.yaricap);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isSame(p) || e.isItem()) continue;

        if (!e.isLivingBase()) dondur(e, asili);
        else if (tick % 10 === 0 && hedefMi(e, p)) agirlastir(e);
    }

    // donmuş nesneler her tick yerinde tutulur, yoksa yerçekimi indirir
    for (var kimlik in asili) hizVer(asili[kimlik].e, 0, 0, 0);

    if (tick % 4 === 0) ciz(w, m, tick);

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, m, asili, tick + 1); });
}

function agirlastir(e)
{
    // 1 saniye verilir, yarım saniyede bir tazelenir: kubbeden çıkan hemen kurtulur
    e.applyPotion(mappet.getPotion("slowness"), 20, AYAR.yavaslik, false);
    e.applyPotion(mappet.getPotion("mining_fatigue"), 20, 2, false);

    if (!e.isPlayer())
    {
        var h = e.getMotion();

        hizVer(e, h.x * 0.3, h.y * 0.6, h.z * 0.3);
    }
}

function dondur(e, asili)
{
    var kimlik = String(e.getUniqueId());

    if (asili[kimlik]) return;

    var h = e.getMotion();

    if (Math.abs(h.x) + Math.abs(h.y) + Math.abs(h.z) < 0.15) return;      // duran nesne: saplanmış ok, tablo

    asili[kimlik] = { e: e, x: h.x, y: h.y, z: h.z };
    hizVer(e, 0, 0, 0);
}

// Kubbe kapanır: herkes kendi hızına kavuşur
function birak(w, m, asili)
{
    for (var kimlik in asili)
    {
        var a = asili[kimlik];

        hizVer(a.e, a.x, a.y, a.z);
    }

    halka(w, SAAT, { x: m.x, y: m.y + 0.2, z: m.z }, AYAR.yaricap, 48, 0);
    fx(w, "endRod", { x: m.x, y: m.y + 2, z: m.z }, 40, AYAR.yaricap / 3, 0.1);
    ses(w, "block.glass.break", m, 1, 0.6);
}

function ciz(w, m, tick)
{
    // kubbe yüzeyinden rastgele noktalar
    for (var i = 0; i < 45; i++)
    {
        var y = Math.random(), a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - y * y) * AYAR.yaricap;

        toz(w, { x: m.x + Math.cos(a) * s, y: m.y + y * AYAR.yaricap, z: m.z + Math.sin(a) * s }, CAM);
    }

    // yerde dönen saat: on iki çentik, biri hızlı biri yavaş iki kol
    var yer = { x: m.x, y: m.y + 0.15, z: m.z };

    halka(w, SAAT, yer, AYAR.yaricap * 0.8, 12, 0);
    kol(w, yer, tick * 0.05, AYAR.yaricap * 0.7);
    kol(w, yer, tick * 0.05 / 12, AYAR.yaricap * 0.45);

    if (tick % 20 === 0) ses(w, "block.note.hat", m, 0.7, tick % 40 === 0 ? 1 : 0.8);
}

function kol(w, m, aci, boy)
{
    cizgi(w, SAAT, m, { x: m.x + Math.cos(aci) * boy, y: m.y, z: m.z + Math.sin(aci) * boy }, 0.4);
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Bekleme süresi: hazırsa yeniden başlatır, değilse kalanı gösterir
function hazirMi(p, anahtar, saniye)
{
    var st = p.getStates();
    var kalan = st.getNumber(anahtar) - Date.now();

    if (kalan > 0)
    {
        p.sendActionBar("§7Bekleme: §e" + (kalan / 1000).toFixed(1) + " sn");
        return false;
    }

    st.setNumber(anahtar, Date.now() + saniye * 1000);

    return true;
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

// Hızı verilen değere getirir. Oyuncuda setMotion istemciye gider;
// diğer varlıklarda aynı işi addMotion görür, o yüzden aradaki fark eklenir
function hizVer(e, x, y, z)
{
    if (e.isPlayer())
    {
        e.setMotion(x, y, z);
        return;
    }

    var m = e.getMotion();

    e.addMotion(x - m.x, y - m.y, z - m.z);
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
