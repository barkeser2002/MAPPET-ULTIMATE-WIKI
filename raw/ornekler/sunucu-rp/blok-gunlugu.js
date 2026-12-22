// blok-gunlugu.js: sandık ve kapılara kim dokundu, kim kırdı; yetkili bakarak sorar
// Tetikleyiciler: block_interact -> dokunma, block_break -> kirma, player_chat -> main (!kayit)

var IZLENEN = /chest|shulker_box|barrel|furnace|hopper|_door$/;
var BLOK_BASI = 10;                // blok başına saklanan son kayıt
var SAKLA_GUN = 7;

function anahtar(boyut, x, y, z)
{
    return "blokg." + boyut + "." + x + "_" + y + "_" + z;
}

function oku(c, a)
{
    var sinir = Date.now() - SAKLA_GUN * 86400000;

    try { return JSON.parse(String(c.getServer().getStates().getString(a)) || "[]").filter(function (k) { return k.an > sinir; }); }
    catch (e) { return []; }
}

function ekle(c, is)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !IZLENEN.test(String(c.getValue("block")))) return;

    var a = anahtar(p.getDimension(), Number(c.getValue("x")), Number(c.getValue("y")), Number(c.getValue("z")));
    var l = oku(c, a), son = l[l.length - 1], ad = String(p.getName());

    // Aynı kişi bir dakika içinde tekrar açarsa yeni satır yazma
    if (son && son.kim === ad && son.is === is && Date.now() - son.an < 60000) return;

    l.push({ kim: ad, is: is, an: Date.now() });
    c.getServer().getStates().setString(a, JSON.stringify(l.slice(-BLOK_BASI)));
}

// Çift sandık ve kapı iki bloktur, kayıt tıklanan yarıda durur: aynı türden komşunun kaydını da ekle
function topla(c, p, x, y, z)
{
    var w = p.getWorld(), blok = w.getBlock(x, y, z), id = String(blok.getBlockId()), l = [], yan = [[0, 0, 0]];

    if (/(:|trapped_)chest$/.test(id)) yan.push([1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]);
    if (/_door$/.test(id)) yan.push([0, 1, 0], [0, -1, 0]);

    yan.forEach(function (k)
    {
        var x2 = x + k[0], y2 = y + k[1], z2 = z + k[2];

        if (w.getBlock(x2, y2, z2).isSameBlock(blok)) l = l.concat(oku(c, anahtar(p.getDimension(), x2, y2, z2)));
    });

    return l.sort(function (a, b) { return b.an - a.an; });
}

function dokunma(c)
{
    if (String(c.getValue("hand")) === "main") ekle(c, "açtı");
}

function kirma(c)
{
    ekle(c, "kırdı");
}

function sure(ms)
{
    var dk = Math.floor(ms / 60000);

    if (dk < 60) return dk + " dk";
    if (dk < 1440) return Math.floor(dk / 60) + " sa";

    return Math.floor(dk / 1440) + " gün";
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!kayit") return;

    c.cancel();

    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    if (ek[1] === "temizle")
    {
        // Maskedeki çıplak nokta "herhangi bir harf" demektir: "blokg.*" yazarsan "blokgun" adlı state de silinir
        c.getServer().getStates().resetMasked("blokg\\.*");
        p.send("§7Bütün blok kayıtları silindi.");
        return;
    }

    var yer = yerBul(p, ek);

    if (!yer) { p.send("§7Bir bloğa bak ya da §f!kayit <x> <y> <z> §7yaz."); return; }

    var l = topla(c, p, yer[0], yer[1], yer[2]);

    p.send("§6Kayıtlar §7" + yer.join(", ") + (l.length ? "" : ": yok"));
    l.slice(0, BLOK_BASI).forEach(function (k) { p.send("§8" + sure(Date.now() - k.an) + " önce §f" + k.kim + " §7" + k.is); });
}

// Koordinat yazıldıysa o, yoksa bakılan blok. Kırılmış sandığın yeri ancak koordinatla sorulur
function yerBul(p, ek)
{
    if (ek.length > 1)
    {
        var tam = ek.length === 4 && ek.slice(1).every(function (s) { return /^-?\d{1,8}$/.test(s); });

        return tam ? [parseInt(ek[1], 10), parseInt(ek[2], 10), parseInt(ek[3], 10)] : null;
    }

    var isin = p.rayTraceBlock(6), b = isin.isBlock() ? isin.getBlock() : null;

    return b ? [b.x, b.y, b.z] : null;
}
