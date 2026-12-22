// aura-secici.js - Aura seçici
// Beş hazır parçacık aurası; tıkladıkça sıradakine geçer, seçim hatırlanır
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/aura-secici.md (oyunda denenmedi)

var AYAR = { tur: 2 };

var AURALAR = [
    { ad: "§bSarmal", ciz: sarmal },
    { ad: "§eGezegen halkası", ciz: gezegen },
    { ad: "§6Alev tacı", ciz: tac },
    { ad: "§fKar bulutu", ciz: kar },
    { ad: "§cKalp atışı", ciz: kalpAtisi }
];

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName()), st = p.getStates();

    if (p.isSneaking())
    {
        delete ACIK[ad];
        st.reset("aura_acik");
        p.sendActionBar("§7Aura kapandı");
        return;
    }

    // açıksa sıradakine geç, kapalıysa son seçileni aç
    var no = st.getNumber("aura_no");

    if (ACIK[ad]) no = (no + 1) % AURALAR.length;

    st.setNumber("aura_no", no);
    st.setNumber("aura_acik", 1);
    p.sendActionBar("§7Aura: " + AURALAR[no].ad);

    if (!ACIK[ad]) baslat(c, p);
}

function giris(c)
{
    var p = oyuncu(c);

    if (p && p.getStates().getNumber("aura_acik") === 1) baslat(c, p);
}

function baslat(c, p)
{
    var ad = String(p.getName());

    SIRA = SIRA + 1;
    ACIK[ad] = SIRA;
    dongu(c, ad, SIRA, 0);
}

function dongu(c, ad, no, tick)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var aura = AURALAR[p.getStates().getNumber("aura_no") % AURALAR.length];

    if (p.getHp() > 0 && p.getGameMode() !== 3) aura.ciz(p.getWorld(), p.getPosition(), tick);

    c.scheduleScript(AYAR.tur - 1, function (ctx) { dongu(ctx, ad, no, tick + AYAR.tur); });
}

// Karşılıklı iki kol ayaktan başa dolanır
function sarmal(w, pos, t)
{
    for (var kol = 0; kol < 2; kol++)
    {
        var a = t * 0.25 + kol * Math.PI, y = (t * 0.05) % 2.1;

        toz(w, { x: pos.x + Math.cos(a) * 0.8, y: pos.y + y, z: pos.z + Math.sin(a) * 0.8 }, kol ? [0.2, 0.9, 1] : [0.1, 0.3, 1]);
    }
}

// Belin çevresinde yatık bir halka
function gezegen(w, pos, t)
{
    for (var i = 0; i < 6; i++)
    {
        var a = t * 0.12 + i / 6 * Math.PI * 2;

        toz(w, { x: pos.x + Math.cos(a) * 1.1, y: pos.y + 1 + Math.sin(a) * 0.35, z: pos.z + Math.sin(a) * 1.1 }, [1, 0.8, 0.25]);
    }
}

// Başın üstünde dönen, uçları kalkıp inen taç
function tac(w, pos, t)
{
    for (var i = 0; i < 5; i++)
    {
        var a = t * 0.06 + i / 5 * Math.PI * 2;

        fx(w, "flame", { x: pos.x + Math.cos(a) * 0.4, y: pos.y + 2.1 + Math.sin(t * 0.2 + i) * 0.08, z: pos.z + Math.sin(a) * 0.4 }, 1, 0, 0);
    }
}

function kar(w, pos, t)
{
    fx(w, "cloud", { x: pos.x, y: pos.y + 2.7, z: pos.z }, 2, 0.25, 0);

    if (t % 4 === 0) fx(w, "snowshovel", { x: pos.x, y: pos.y + 2.5, z: pos.z }, 2, 0.3, 0);
}

// Göğüste iki kısa atış, sonra ara: güm güm ... güm güm
function kalpAtisi(w, pos, t)
{
    var an = t % 24;

    if (an !== 0 && an !== 6) return;

    halka(w, [1, 0.1, 0.2], { x: pos.x, y: pos.y + 1.2, z: pos.z }, an === 0 ? 0.6 : 0.9, 16, 0);

    if (an === 0) ses(w, "block.note.basedrum", pos, 0.25, 0.6);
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

// Döngünün her turunda: güç hâlâ açıksa oyuncuyu, değilse null verir
function acikOyuncu(c, ad, no)
{
    if (ACIK[ad] !== no) return null;       // kapatıldı ya da yeni döngü başladı

    var p = c.getServer().getPlayer(ad);

    if (!p) delete ACIK[ad];                // oyundan çıktı

    return p;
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
