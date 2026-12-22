// gece-donusumu.js - Gece dönüşümü
// Gece olunca kurda dönüştürüp güç verir, gün doğunca eski haline getirir
// Bağlama: sağ tık ve player_login -> main, giris
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/gece-donusumu.md (oyunda denenmedi)

var AYAR = {
    morph: '{Name:"minecraft:wolf"}',
    gucler: [["speed", 1], ["strength", 1], ["night_vision", 0], ["jump_boost", 1]],
    baslangic: 13000, bitis: 23000, halsizlik: 10
};

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var st = p.getStates();

    insanOl(p, false);          // kurtsa önce eski haline döner

    if (st.has("lanet_eski"))
    {
        p.sendActionBar("§cBurası dar, açık bir yerde yeniden dene");
        return;
    }

    var no = acKapa(p, "Gece laneti");

    if (!no)
    {
        st.reset("lanet_acik");
        return;
    }

    st.setNumber("lanet_acik", 1);
    dongu(c, String(p.getName()), no);
}

function giris(c)
{
    var p = oyuncu(c);

    if (!p || p.getStates().getNumber("lanet_acik") !== 1) return;

    var ad = String(p.getName());

    SIRA = SIRA + 1;
    ACIK[ad] = SIRA;
    dongu(c, ad, SIRA);
}

function dongu(c, ad, no)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var saat = p.getWorld().getTime() % 24000;
    var gece = p.getDimension() === 0 && saat >= AYAR.baslangic && saat < AYAR.bitis;
    var kurt = p.getStates().has("lanet_eski");         // eski morph saklandıysa şu an kurttur

    if (gece && !kurt) kurtOl(p);
    if (!gece && kurt) insanOl(p, true);
    if (gece) gucVer(p);

    c.scheduleScript(40, function (ctx) { dongu(ctx, ad, no); });
}

function gucVer(p)
{
    for (var i = 0; i < AYAR.gucler.length; i++)
    {
        // 15 saniye verilir, 2 saniyede bir tazelenir: gece bitince kendiliğinden söner
        p.applyPotion(mappet.getPotion(AYAR.gucler[i][0]), 300, AYAR.gucler[i][1], false);
    }
}

function kurtOl(p)
{
    p.getStates().setString("lanet_eski", morphMetni(p) || "yok");
    morphTak(p, AYAR.morph);

    duman(p);
    ses(p.getWorld(), "entity.wolf.howl", p.getPosition(), 3, 0.8);
    p.sendTitle("§4Ay yükseldi");
}

function insanOl(p, halsiz)
{
    var st = p.getStates(), eski = st.getString("lanet_eski");

    if (!st.has("lanet_eski")) return;

    morphTak(p, eski === "yok" ? "" : eski);

    if (eski === "yok" && p.getMorph()) return;     // dar yerde morph çıkmaz; sonraki turda yeniden denenir

    st.reset("lanet_eski");
    duman(p);

    for (var i = 0; i < AYAR.gucler.length; i++) p.removePotion(mappet.getPotion(AYAR.gucler[i][0]));

    if (halsiz) p.applyPotion(mappet.getPotion("weakness"), AYAR.halsizlik * 20, 1, true);
}

function duman(p)
{
    fx(p.getWorld(), "largesmoke", govde(p), 30, 0.4, 0.05);
    fx(p.getWorld(), "witchMagic", govde(p), 20, 0.5, 0.1);
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Basılı tutulan sağ tık 4 tick'te bir yinelenir; yinelemelerde false verir
var TIK = {};

function tekTik(p)
{
    var ad = String(p.getName()), onceki = TIK[ad] || 0;

    TIK[ad] = Date.now();

    return TIK[ad] - onceki > 400;
}

// Aç/kapa: açıyorsa yeni döngünün numarasını, kapatıyorsa 0 verir
function acKapa(p, etiket)
{
    var ad = String(p.getName());

    if (ACIK[ad])
    {
        delete ACIK[ad];
        p.send("§7" + etiket + ": §cKAPALI");

        return 0;
    }

    SIRA = SIRA + 1;
    ACIK[ad] = SIRA;
    p.send("§7" + etiket + ": §aAÇIK");

    return SIRA;
}

// Döngünün her turunda: güç hâlâ açıksa oyuncuyu, değilse null verir
function acikOyuncu(c, ad, no)
{
    if (ACIK[ad] !== no) return null;       // kapatıldı ya da yeni döngü başladı

    var p = c.getServer().getPlayer(ad);

    if (!p) delete ACIK[ad];                // oyundan çıktı

    return p;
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
