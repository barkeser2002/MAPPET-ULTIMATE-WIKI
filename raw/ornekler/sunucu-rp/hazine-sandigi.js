// hazine-sandigi.js: aralıklarla rastgele bir noktada ganimet sandığı çıkarır, ipucu duyurur
// Tetikleyiciler: server_tick (Frequency 20) -> main, block_interact -> acildi

var ARA_DK = 30, OMUR_DK = 10;

// Sandığın çıkabileceği yerler: hava bloğu, altı dolu olmalı
var YERLER = [
    { x: 120, y: 70, z: -40, ipucu: "Değirmenin arkasında" },
    { x: -65, y: 64, z: 210, ipucu: "Eski iskelede" },
    { x: 300, y: 82, z: 95, ipucu: "Tepedeki mezarlıkta" }
];

// [eşya, en az, en çok, şans]. İlk satırın şansı 1: sandık hiç boş çıkmaz
var GANIMET = [
    ["minecraft:gold_ingot", 2, 8, 1],
    ["minecraft:emerald", 1, 4, 0.6],
    ["minecraft:diamond", 1, 2, 0.3],
    ["minecraft:golden_apple", 1, 1, 0.25]
];

var HAVA = "minecraft:air", SANDIK = "minecraft:chest";
var KAYIT = "rp_hazine", ESKI = "rp_hazine_eski";

function oku(st, anahtar, yoksa)
{
    var ham = String(st.getString(anahtar));

    return ham ? JSON.parse(ham) : yoksa;
}

function yaz(st, anahtar, deger)
{
    st.setString(anahtar, JSON.stringify(deger));
}

function blokId(w, x, y, z)
{
    var b = w.getBlock(x, y, z);

    return b === null ? HAVA : String(b.getBlockId());
}

// Yüklü olmayan yerde bütün bloklar hava görünür: üç bloktan biri doluysa alan yüklüdür
function yuklu(w, yer)
{
    return [yer.y, yer.y - 1, 0].some(function (y) { return blokId(w, yer.x, y, yer.z) !== HAVA; });
}

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}

function main(c)
{
    var sunucu = c.getServer(), st = sunucu.getStates(), w = sunucu.getWorld(0), simdi = Date.now();

    eskileriKaldir(st, w);

    var h = oku(st, KAYIT, null);

    if (h) { izle(c, st, w, h, simdi); return; }

    if (!st.has("rp_hazine_an")) st.setNumber("rp_hazine_an", simdi);
    if (simdi - st.getNumber("rp_hazine_an") < ARA_DK * 60000 || sunucu.getAllPlayers().size() === 0) return;

    var yer = YERLER[Math.floor(Math.random() * YERLER.length)];

    st.setNumber("rp_hazine_an", simdi);
    yaz(st, KAYIT, { x: yer.x, y: yer.y, z: yer.z, bitis: simdi + OMUR_DK * 60000, kondu: false, acan: "" });
    duyur(c, "§6Bir hazine sandığı belirdi! §eİpucu: §f" + yer.ipucu + " §7(" + OMUR_DK + " dakika)");
}

// Süren av: alan yüklenince sandığı koy, süre dolunca ya da sandık kırılınca bitir
function izle(c, st, w, h, simdi)
{
    if (simdi > h.bitis)
    {
        // Alan yüklü değilse sandık orada kalır; yeri not et, yüklenince kaldır
        if (h.kondu && !kaldir(w, h)) yaz(st, ESKI, oku(st, ESKI, []).concat([{ x: h.x, y: h.y, z: h.z }]));

        bitir(c, st, "§7Hazine sandığı ortadan kayboldu.");
        return;
    }

    if (!yuklu(w, h)) return;                              // henüz kimse yaklaşmadı

    var blok = blokId(w, h.x, h.y, h.z);

    if (h.kondu)
    {
        if (blok !== SANDIK) bitir(c, st, "§7Hazine sandığı kırıldı.");
    }
    else if (blok !== HAVA) bitir(c, st, "§7Hazine sandığı ortadan kayboldu.");      // yer dolu
    else
    {
        w.setBlock(mappet.createBlockState(SANDIK, 2), h.x, h.y, h.z);
        doldur(w.getInventory(h.x, h.y, h.z));
        h.kondu = true;
        yaz(st, KAYIT, h);
    }
}

function bitir(c, st, yazi)
{
    st.reset(KAYIT);
    duyur(c, yazi);
}

function doldur(inv)
{
    var bas = Math.floor(Math.random() * inv.size());

    for (var i = 0; i < GANIMET.length; i++)
    {
        var g = GANIMET[i], adet = g[1] + Math.floor(Math.random() * (g[2] - g[1] + 1));

        // 7'şer atlayınca 27 yuvalı sandıkta aynı yuvaya ikinci eşya düşmez
        if (Math.random() < g[3]) inv.setStack((bas + i * 7) % inv.size(), mappet.createItem(g[0], adet));
    }
}

function acildi(c)
{
    var p = c.getSubject(), st = c.getServer().getStates(), h = oku(st, KAYIT, null);

    if (!h || !h.kondu || h.acan || !p || !p.isPlayer() || p.getDimension() !== 0) return;
    if (Number(c.getValue("x")) !== h.x || Number(c.getValue("y")) !== h.y || Number(c.getValue("z")) !== h.z) return;

    h.acan = String(p.getName());
    h.bitis = Date.now() + 60000;                          // bulunduktan bir dakika sonra kaldır
    yaz(st, KAYIT, h);
    duyur(c, "§6Hazineyi §e" + h.acan + " §6buldu!");
}

// Alan yüklü değilse false. Sandık önce boşaltılır: kalan eşya yere saçılmasın
function kaldir(w, yer)
{
    if (!yuklu(w, yer)) return false;

    if (blokId(w, yer.x, yer.y, yer.z) === SANDIK)
    {
        w.getInventory(yer.x, yer.y, yer.z).clear();
        w.setBlock(mappet.createBlockState(HAVA, 0), yer.x, yer.y, yer.z);
    }

    return true;
}

function eskileriKaldir(st, w)
{
    var liste = oku(st, ESKI, []), kalan = liste.filter(function (yer) { return !kaldir(w, yer); });

    if (kalan.length < liste.length) yaz(st, ESKI, kalan);
}
