// hapis-cezasi.js: süreli hapis; süre yalnız oyundayken işler, hücreden çıkan geri konur
// Tetikleyiciler: player_chat -> main, server_tick (Frequency 20) -> say
// Komutlar: !hapis <oyuncu> <dakika> <sebep>, !tahliye <oyuncu>

var HUCRE = { boyut: 0, x: 250.5, y: 60, z: 80.5, yaricap: 4 };
var CIKIS = { boyut: 0, x: 240.5, y: 64, z: 80.5 };
var EN_COK_DK = 60;

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

// Hapisteki polis komut kullanamaz, yoksa kendini tahliye ederdi
function polis(p)
{
    return String(p.getStates().getString("rp_meslek")) === "polis" && p.getStates().getNumber("rp_hapis") <= 0;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (komut !== "!hapis" && komut !== "!tahliye") return;

    c.cancel();

    if (!yetkili(p) && !polis(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h) { p.send("§cOyuncu çevrimdışı ya da ad eksik."); return; }

    if (yetkili(h) && !yetkili(p)) { p.send("§cYetkiliye işlem yapamazsın."); return; }
    if (komut === "!tahliye") tahliye(p, h);
    else hapset(p, h, ek);
}

function tahliye(p, h)
{
    if (h.getStates().getNumber("rp_hapis") <= 0) { p.send("§7" + h.getName() + " hapiste değil."); return; }

    birak(h);
    p.send("§a" + h.getName() + " serbest.");
}

function hapset(p, h, ek)
{
    var dk = /^\d{1,3}$/.test(String(ek[2] || "")) ? parseInt(ek[2], 10) : 0, sebep = ek.slice(3).join(" ");

    if (dk < 1 || dk > EN_COK_DK || !sebep) { p.send("§7Kullanım: §f!hapis <oyuncu> <1-" + EN_COK_DK + " dakika> <sebep>"); return; }

    koy(h, dk, sebep);
    p.send("§a" + h.getName() + " " + dk + " dakika hapse girdi.");
    mappet.getLogger().info("hapis: " + p.getName() + " -> " + h.getName() + " " + dk + " dk: " + sebep);
}

function tasi(p, y)
{
    if (p.getHp() <= 0) return;                                    // ölüm ekranında taşıma, doğunca yakalanır

    p.dismount();                                                  // at, tekne ve araçtan indir

    if (p.getDimension() !== y.boyut) p.setDimension(y.boyut);

    p.setPosition(y.x, y.y, y.z);
    p.setFallDistance(0);
}

function koy(h, dk, sebep)
{
    h.getStates().setNumber("rp_hapis", dk * 60);                  // kalan saniye
    h.getStates().setString("rp_hapis_sebep", sebep.slice(0, 100));
    h.getStates().reset("rp_kelepce");                             // kelepce.js kullanıyorsan
    tasi(h, HUCRE);
    h.sendSubtitle("§7" + sebep.slice(0, 40));
    h.sendTitle("§c" + dk + " dakika hapis");
}

function birak(h)
{
    h.getStates().reset("rp_hapis");
    h.getStates().reset("rp_hapis_sebep");
    tasi(h, CIKIS);
    h.sendTitle("§aSerbestsin");
}

// Frequency 20: saniyede bir. Çevrimdışı oyuncu listede olmadığı için süresi durur
function say(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates(), kalan = st.getNumber("rp_hapis");

        if (kalan <= 0) continue;
        if (kalan <= 1) { birak(p); continue; }

        st.setNumber("rp_hapis", kalan - 1);

        var s = p.getPosition(), dx = s.x - HUCRE.x, dz = s.z - HUCRE.z;

        // Kaçış, ışınlanma ya da ölüp doğma: hücreye geri
        if (p.getDimension() !== HUCRE.boyut || Math.sqrt(dx * dx + dz * dz) > HUCRE.yaricap || Math.abs(s.y - HUCRE.y) > 4) tasi(p, HUCRE);

        p.sendActionBar("§7Kalan ceza: §f" + Math.floor(kalan / 60) + ":" + ("0" + Math.floor(kalan % 60)).slice(-2) + " §8" + st.getString("rp_hapis_sebep"));
    }
}
