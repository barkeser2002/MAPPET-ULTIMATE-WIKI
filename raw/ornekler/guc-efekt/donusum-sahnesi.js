// donusum-sahnesi.js - Dönüşüm sahnesi
// Havalanıp güç toplama, patlama, süreli üst biçim ve geri dönüş: baştan sona dönüşüm
// Bağlama: sağ tık, entity_attacked ve player_login -> main, koru, giris
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/donusum-sahnesi.md (oyunda denenmedi)

var AYAR = {
    toplama: 60, sure: 45, bekleme: 90, yorgunluk: 8, morph: "",
    gucler: [["speed", 2], ["strength", 2], ["resistance", 1], ["jump_boost", 2]],
    ic: [1, 1, 0.75], dis: [1, 0.75, 0.1]
};

var FORM = {};      // oyuncu adı -> { asama: "sahne" ya da "form", bitir: true olunca döngü sonlanır }

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName()), f = FORM[ad];

    if (f)
    {
        if (f.asama === "form") f.bitir = true;
        return;
    }

    if (!hazirMi(p, "donusum_bekleme", AYAR.bekleme)) return;

    FORM[ad] = { asama: "sahne", bitir: false };
    ses(p.getWorld(), "block.portal.trigger", p.getPosition(), 0.6, 0.7);
    sahne(c, ad, 0);
}

// ---- 1. aşama: güç toplama ----

function sahne(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getHp() <= 0)
    {
        delete FORM[ad];
        return;
    }

    if (tick >= AYAR.toplama)
    {
        patla(c, p, ad);
        return;
    }

    var w = p.getWorld(), pos = p.getPosition(), k = tick / AYAR.toplama;

    // ilk yarıda yavaşça yüksel, sonra havada asılı kal
    p.setMotion(0, k < 0.5 ? 0.07 : 0.005, 0);
    p.setFallDistance(0);

    // çevreden içeri akan noktalar: k büyüdükçe sıklaşır
    for (var i = 0; i < 3 + k * 8; i++)
    {
        var a = Math.random() * Math.PI * 2, r = 4 * (1 - (tick % 12) / 12) + 0.6;

        toz(w, { x: pos.x + Math.cos(a) * r, y: pos.y + Math.random() * 2, z: pos.z + Math.sin(a) * r }, AYAR.dis);
    }

    // yerden yükselen, sıkışan halka
    halka(w, AYAR.ic, { x: pos.x, y: pos.y + (tick % 15) / 15 * 2.2, z: pos.z }, 1.4 - k * 0.6, 14, tick * 0.2);

    if (tick % 10 === 0) ses(w, "block.note.basedrum", pos, 0.5 + k, 0.5 + k);
    if (tick === 20) p.sendActionBar("§eGüç toplanıyor...");
    if (tick === AYAR.toplama - 8) ses(w, "entity.lightning.thunder", pos, 1, 1.6);

    c.scheduleScript(0, function (ctx) { sahne(ctx, ad, tick + 1); });
}

// entity_attacked: sahne sırasında gelen vuruşu sil
function koru(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var f = FORM[String(p.getName())];

    if (f && f.asama === "sahne") c.cancel();
}

// ---- 2. aşama: patlama ve biçim değişimi ----

function patla(c, p, ad)
{
    var w = p.getWorld(), m = govde(p);

    FORM[ad].asama = "form";

    if (AYAR.morph)
    {
        if (!p.getStates().has("donusum_eski")) p.getStates().setString("donusum_eski", morphMetni(p) || "yok");

        morphTak(p, AYAR.morph);
    }

    fx(w, "hugeexplosion", m, 1, 0, 0);
    fx(w, "fireworksSpark", m, 60, 0.3, 0.4);
    ses(w, "entity.generic.explode", m, 2, 0.8);
    ses(w, "entity.enderdragon.growl", m, 1, 1.4);

    p.sendTitleDurations(0, 25, 10);
    p.sendTitle("§e§lÜST BİÇİM");

    canlilar(w, m, 6, p).forEach(function (e) { savur(e, m, 1.2, 0.5); });

    dalga(c, m, 0);
    form(c, ad, 0);
}

// Üç eksende genişleyen halkalar
function dalga(c, m, kare)
{
    var w = c.getWorld(), r = 1 + kare * 1.2, n = 16 + kare * 5;

    halka(w, AYAR.dis, m, r, n, 0);

    for (var i = 0; i < n; i++)
    {
        var a = i / n * Math.PI * 2, u = Math.cos(a) * r, v = Math.sin(a) * r;

        toz(w, { x: m.x + u, y: m.y + v, z: m.z }, AYAR.ic);
        toz(w, { x: m.x, y: m.y + v, z: m.z + u }, AYAR.ic);
    }

    if (kare < 5) c.scheduleScript(0, function (ctx) { dalga(ctx, m, kare + 1); });
}

// ---- 3. aşama: üst biçim ----

function form(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad), f = FORM[ad];

    if (!p)
    {
        delete FORM[ad];        // çıktı; morph'u giris() geri verir
        return;
    }

    if (f.bitir || p.getHp() <= 0 || tick >= AYAR.sure * 20)
    {
        delete FORM[ad];
        geriDon(p);
        return;
    }

    aura(p.getWorld(), p.getPosition(), tick);

    if (tick % 20 === 0)
    {
        for (var i = 0; i < AYAR.gucler.length; i++)
        {
            p.applyPotion(mappet.getPotion(AYAR.gucler[i][0]), 50, AYAR.gucler[i][1], false);
        }

        p.sendActionBar("§6Üst biçim " + cubuk(1 - tick / (AYAR.sure * 20), 25, "§e"));
    }

    c.scheduleScript(1, function (ctx) { form(ctx, ad, tick + 2); });
}

// Yukarı doğru daralan alev: noktalar yükseldikçe merkeze yaklaşır
function aura(w, pos, tick)
{
    for (var i = 0; i < 7; i++)
    {
        var h = Math.random(), a = Math.random() * Math.PI * 2, r = 0.85 * (1 - h * h * 0.8);

        toz(w, { x: pos.x + Math.cos(a) * r, y: pos.y + h * 2.6, z: pos.z + Math.sin(a) * r }, h > 0.6 ? AYAR.ic : AYAR.dis);
    }

    if (tick % 30 === 0) ses(w, "block.fire.ambient", pos, 0.6, 0.8);
}

// ---- 4. aşama: geri dönüş ----

function geriDon(p)
{
    var sureTick = AYAR.yorgunluk * 20;

    morphGeriVer(p);

    for (var i = 0; i < AYAR.gucler.length; i++) p.removePotion(mappet.getPotion(AYAR.gucler[i][0]));

    p.applyPotion(mappet.getPotion("weakness"), sureTick, 1, true);
    p.applyPotion(mappet.getPotion("slowness"), sureTick, 0, true);

    fx(p.getWorld(), "cloud", govde(p), 25, 0.4, 0.05);
    ses(p.getWorld(), "block.fire.extinguish", p.getPosition(), 0.8, 0.8);
    p.sendActionBar("§7Güç tükendi");
}

function morphGeriVer(p)
{
    var st = p.getStates();

    if (!st.has("donusum_eski")) return;

    var eski = st.getString("donusum_eski");

    morphTak(p, eski === "yok" ? "" : eski);

    if (eski === "yok" && p.getMorph()) return;     // dar yerde morph çıkmaz; kayıt kalır, giriste yeniden denenir

    st.reset("donusum_eski");
}

function giris(c)
{
    var p = oyuncu(c);

    if (p && !FORM[String(p.getName())]) morphGeriVer(p);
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

// Basılı tutulan sağ tık 4 tick'te bir yinelenir; yinelemelerde false verir
var TIK = {};

function tekTik(p)
{
    var ad = String(p.getName()), onceki = TIK[ad] || 0;

    TIK[ad] = Date.now();

    return TIK[ad] - onceki > 400;
}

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

// cubuk(0.6, 10) -> altısı renkli, dördü gri on çizgi
function cubuk(oran, uzunluk, renk)
{
    var dolu = Math.round(Math.max(0, Math.min(1, oran)) * uzunluk);

    return renk + new Array(dolu + 1).join("|") + "§8" + new Array(uzunluk - dolu + 1).join("|");
}

// Şu anki morph'un metni; morph yoksa boş dizgi
function morphMetni(p)
{
    var m = p.getMorph();

    return m ? String(mappet.toNBT(m).stringify()) : "";
}

// Metinden morph takar. Boş metin morph'u kaldırır; bozuk metinde dokunmaz
function morphTak(p, metin)
{
    if (!metin)
    {
        p.setMorph(null);
        return;
    }

    var m = null;

    try { m = mappet.createMorph(metin); } catch (err) { m = null; }

    if (m) p.setMorph(m);
    else mappet.getLogger().error("Morph okunamadı: " + metin);
}
