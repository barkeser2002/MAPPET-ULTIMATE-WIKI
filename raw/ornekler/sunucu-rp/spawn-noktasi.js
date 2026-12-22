// spawn-noktasi.js: !spawn komutu, kıpırdamadan bekleme, yöneticinin noktayı ayarlaması
// Tetikleyici: player_chat -> main   Komutlar: !spawn, !spawn ayarla

var ANAHTAR = "rp_spawn";
var BEKLE_SN = 3;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!spawn") { c.cancel(); git(c, p); }
    else if (m === "!spawn ayarla") { c.cancel(); ayarla(c, p); }
}

function ayarla(c, p)
{
    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    if (Math.abs(p.getDimension()) > 1) { p.send("§cSpawn yalnız ana dünya, Nether ya da End'de olabilir."); return; }

    var pos = p.getPosition();

    c.getServer().getStates().setString(ANAHTAR, JSON.stringify({ x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension() }));
    p.send("§aSpawn noktası ayarlandı.");
}

function git(c, p)
{
    var ham = String(c.getServer().getStates().getString(ANAHTAR));

    if (!ham) { p.send("§cSpawn ayarlanmamış. Yönetici: §f!spawn ayarla"); return; }

    var n = JSON.parse(ham), ad = String(p.getName()), bas = p.getPosition();

    p.send("§7" + BEKLE_SN + " saniye kıpırdama...");

    c.scheduleScript(BEKLE_SN * 20, function (e)
    {
        var q = e.getServer().getPlayer(ad);          // oyuncu bu arada çıkmış olabilir

        if (!q) return;

        var s = q.getPosition(), dx = s.x - bas.x, dz = s.z - bas.z;

        if (dx * dx + dz * dz > 1) { q.send("§cKıpırdadın, ışınlanma iptal."); return; }

        q.dismount();                                 // binekteyken oyun oyuncuyu bineğe geri çeker

        if (q.getDimension() !== n.boyut) q.setDimension(n.boyut);

        q.setPosition(n.x, n.y, n.z);
        q.setFallDistance(0);
        q.send("§aSpawn noktasına geldin.");
    });
}
