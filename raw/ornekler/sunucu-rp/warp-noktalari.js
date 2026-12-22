// warp-noktalari.js: herkesin kullandığı adlı ışınlanma noktaları, isteğe bağlı ücret
// Tetikleyici: player_chat -> main   Komutlar: !warp, !warp <ad>, !warp ekle <ad> [ücret], !warp sil <ad>

var KAYIT = "rp_warplar", PARA = "rp_para";
var ARA_MS = 10000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!warp") return;

    c.cancel();

    if (!ek[1]) liste(c, p);
    else if (ek[1] === "ekle") ekle(c, p, ek[2], ek[3]);
    else if (ek[1] === "sil") sil(c, p, ek[2]);
    else git(c, p, ek[1]);
}

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, w)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(w));
}

// Her noktayı tıklanabilir satır olarak yazar
function liste(c, p)
{
    var w = oku(c), adlar = Object.keys(w).sort();

    p.send(adlar.length ? "§6§lIşınlanma noktaları §7(tıkla)" : "§7Henüz nokta yok.");

    adlar.forEach(function (ad)
    {
        var m = mappet.createCompound();

        m.setString("text", "§e> " + ad + (w[ad].ucret > 0 ? " §7(" + w[ad].ucret + " TL)" : ""));
        m.setNBT("clickEvent", '{action:"run_command",value:"!warp ' + ad + '"}');
        p.sendRaw(m);
    });
}

function yetkiliMi(p)
{
    if (p.getStates().getNumber("rp_yetkili") === 1) return true;

    p.send("§cBu komut için yetkin yok.");

    return false;
}

function ekle(c, p, ad, ucret)
{
    if (!yetkiliMi(p)) return;

    // Ad tıklama komutuna yazılıyor: yalnız harf ve rakama izin ver
    if (!/^[a-z0-9]{2,16}$/.test(String(ad || "")) || ad === "ekle" || ad === "sil" || !/^\d{1,6}$/.test(String(ucret || "0")))
    {
        p.send("§7Kullanım: §f!warp ekle <ad> [ücret] §7(ad: küçük harf ve rakam)");
        return;
    }

    if (Math.abs(p.getDimension()) > 1) { p.send("§cNokta yalnız ana dünya, Nether ya da End'de olabilir."); return; }

    var w = oku(c), pos = p.getPosition();

    w[ad] = { x: pos.x, y: pos.y, z: pos.z, yaw: p.getYaw(), boyut: p.getDimension(), ucret: parseInt(ucret || "0", 10) };
    yaz(c, w);
    p.send("§a" + ad + " eklendi.");
}

function sil(c, p, ad)
{
    if (!yetkiliMi(p)) return;

    var w = oku(c);

    if (!w.hasOwnProperty(ad)) { p.send("§cBöyle bir nokta yok."); return; }

    delete w[ad];
    yaz(c, w);
    p.send("§7" + ad + " silindi.");
}

function git(c, p, ad)
{
    var w = oku(c), st = p.getStates(), kalan = st.getNumber("rp_warp_an") + ARA_MS - Date.now();

    if (!w.hasOwnProperty(ad)) { p.send("§cBöyle bir nokta yok. Liste: §f!warp"); return; }
    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 1000) + " saniye bekle."); return; }

    var n = w[ad];

    if (st.getNumber(PARA) < n.ucret) { p.send("§cÜcret " + n.ucret + " TL."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - n.ucret);
    st.setNumber("rp_warp_an", Date.now());

    p.dismount();                      // binekteyken oyun oyuncuyu bineğe geri çeker

    if (p.getDimension() !== n.boyut) p.setDimension(n.boyut);

    p.setPosition(n.x, n.y, n.z);
    p.setRotations(0, n.yaw, n.yaw);
    p.setFallDistance(0);
    p.send("§a" + ad + (n.ucret > 0 ? " §7(-" + n.ucret + " TL)" : ""));
}
