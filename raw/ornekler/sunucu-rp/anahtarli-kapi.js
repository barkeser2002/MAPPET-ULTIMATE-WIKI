// anahtarli-kapi.js: kapıyı kilitleme, anahtar basma ve kopyalama
// Tetikleyiciler: block_interact -> main, block_break -> kirma, player_chat -> komut
// Komutlar: !kilitle (kapıya bakarken), !anahtar (kopya, ücretli), !kilitac

var KAYIT = "rp_kilitler", PARA = "rp_para";
var KOPYA_UCRETI = 50;
var KAPI = /_door$|trapdoor$|fence_gate$/;

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, k)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(k));
}

// Kapının iki yarısı tek kayıt olsun: üst yarıya (meta 8 ve üstü) dokunulduysa bir blok aşağısı
function kapiAnahtari(boyut, blok, meta, x, y, z)
{
    if (/_door$/.test(blok) && (meta & 8) === 8) y--;

    return boyut + ":" + x + "," + y + "," + z;
}

function olaydan(c, p)
{
    return kapiAnahtari(p.getDimension(), String(c.getValue("block")), Number(c.getValue("meta")), Number(c.getValue("x")), Number(c.getValue("y")), Number(c.getValue("z")));
}

// Eldeki eşyada bu kilidin numarası var mı?
function anahtarUyuyor(p, no)
{
    var e = p.getMainItem();

    return !e.isEmpty() && e.hasData() && String(e.getData().getString("RpAnahtar")) === no;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !KAPI.test(String(c.getValue("block")))) return;

    var kilit = oku(c)[olaydan(c, p)];

    if (!kilit || anahtarUyuyor(p, kilit.no)) return;

    c.cancel();

    if (String(c.getValue("hand")) !== "main") return;

    tazele(c);
    p.sendActionBar("§cKilitli. Doğru anahtarı eline al.");
    p.playStaticSound("minecraft:block.chest.locked", 1, 1);
}

// Oyuncunun ekranı kapıyı açılmış sanır; üst yarıya tıklandıysa oyun alt yarıyı düzeltmez.
// Alt yarıyı aynı anda değiştirip geri koymak gerçek hâlini yeniden yollatır
function tazele(c)
{
    var blok = String(c.getValue("block")), x = Number(c.getValue("x")), y = Number(c.getValue("y")) - 1, z = Number(c.getValue("z"));

    if (!/_door$/.test(blok) || (Number(c.getValue("meta")) & 8) !== 8) return;

    var w = c.getWorld(), alt = w.getBlock(x, y, z);

    if (String(alt.getBlockId()) !== blok) return;

    w.setBlock(mappet.createBlockState(blok, alt.getMeta() ^ 4), x, y, z);
    w.setBlock(mappet.createBlockState(blok, alt.getMeta()), x, y, z);
}

// Kırılan kapının kaydı; kapının altındaki zemin kırılıyorsa da o kapının kaydı, çünkü kapı zeminle düşer
function kirilan(c, p)
{
    if (KAPI.test(String(c.getValue("block")))) return olaydan(c, p);

    var x = Number(c.getValue("x")), y = Number(c.getValue("y")) + 1, z = Number(c.getValue("z"));
    var ust = String(c.getWorld().getBlock(x, y, z).getBlockId());

    return /_door$/.test(ust) ? kapiAnahtari(p.getDimension(), ust, 0, x, y, z) : "";
}

// Kilitli kapıyı yalnız sahibi ve yetkili kırabilir; kırınca kilit silinir
function kirma(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var hepsi = oku(c), yer = kirilan(c, p), kilit = hepsi[yer];

    if (!kilit) return;

    if (kilit.sahip !== String(p.getUniqueId()) && p.getStates().getNumber("rp_yetkili") !== 1)
    {
        c.cancel();
        p.sendActionBar("§cBu kapı kilitli.");
        return;
    }

    delete hepsi[yer];
    yaz(c, hepsi);
}

function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!kilitle" && m !== "!anahtar" && m !== "!kilitac") return;

    c.cancel();

    var bakis = p.rayTraceBlock(5), yer = null;

    if (bakis.isBlock())
    {
        var b = bakis.getBlock(), blok = c.getWorld().getBlock(b.x, b.y, b.z), id = String(blok.getBlockId());

        if (KAPI.test(id)) yer = kapiAnahtari(p.getDimension(), id, blok.getMeta(), b.x, b.y, b.z);
    }

    if (!yer) { p.send("§7Önce bir kapıya bak."); return; }

    islem(c, p, m, yer);
}

function islem(c, p, m, yer)
{
    var hepsi = oku(c), kilit = hepsi[yer], st = p.getStates();

    if (m === "!kilitle")
    {
        if (kilit) { p.send("§cBu kapı zaten kilitli."); return; }

        kilit = hepsi[yer] = { sahip: String(p.getUniqueId()), no: "K" + Math.floor(Math.random() * 1e9) };
        yaz(c, hepsi);
        anahtarVer(p, kilit.no, yer);
        p.send("§aKapı kilitlendi, anahtarı aldın.");
        return;
    }

    var sahip = kilit && kilit.sahip === String(p.getUniqueId());

    // Yetkili sahipsiz kalan kilidi kaldırabilir ama anahtar bastıramaz
    if (!sahip && !(kilit && m === "!kilitac" && st.getNumber("rp_yetkili") === 1)) { p.send("§cBu kapının sahibi değilsin."); return; }
    if (m === "!kilitac") { delete hepsi[yer]; yaz(c, hepsi); p.send("§7Kilit kaldırıldı."); return; }
    if (st.getNumber(PARA) < KOPYA_UCRETI) { p.send("§cAnahtar kopyası " + KOPYA_UCRETI + " TL."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - KOPYA_UCRETI);
    anahtarVer(p, kilit.no, yer);
    p.send("§aAnahtar kopyalandı.");
}

function anahtarVer(p, no, yer)
{
    var e = mappet.createItem("minecraft:tripwire_hook", 1), d = e.getData();

    d.setString("RpAnahtar", no);
    e.setData(d);
    e.setDisplayName("§eKapı anahtarı");
    e.addLore("§7Konum: " + yer.split(":")[1]);
    p.giveItem(e, true, true);
}
