// bayilma.js: ölümcül hasarda ölmek yerine yere yığılma; başka oyuncu kaldırabilir
// Tetikleyiciler: entity_damaged -> main (en sona), server_tick (Frequency 20) -> say, player_chat -> komut (!kaldir, !pes)

var SURE_SN = 60;                  // bu süre içinde kaldırılmazsa ölür
var KALDIRMA_SN = 5;               // yardım eden bu kadar yakında beklemeli
var KALKINCA_CAN = 6;
var MENZIL = 3;

function baygin(p)
{
    return p.getStates().getNumber("rp_baygin") > 0;
}

// isEntityInRadius boyuta bakmaz
function yakin(a, b, uzaklik)
{
    return a.getDimension() === b.getDimension() && a.isEntityInRadius(b, uzaklik);
}

function main(c)
{
    var p = c.getSubject(), vuran = c.getObject();

    if (vuran && vuran.isPlayer() && baygin(vuran)) { c.cancel(); return; }        // baygın vuramaz
    if (!p || !p.isPlayer()) return;

    var olumcul = p.getHp() - Number(c.getValue("damage")) <= 0;

    // Boşluk, /kill ve oldur() içindeki kill() bu türle gelir: engelleme, yalnız kaydı temizle
    if (String(c.getValue("damageType")) === "outOfWorld")
    {
        if (olumcul && baygin(p)) temizle(p);

        return;
    }

    if (baygin(p)) { c.cancel(); return; }                         // baygınken yeni hasar alma
    if (!olumcul) return;

    c.cancel();
    bayilt(c, p);
}

function bayilt(c, p)
{
    p.getStates().setNumber("rp_baygin", SURE_SN);
    mappet.set("bayilma.yardim." + p.getUniqueId(), null);         // önceki baygınlıktan yardım kalmasın
    p.setHp(1);
    yatir(p);
    p.sendTitleDurations(5, 60, 10);
    p.sendSubtitle("§7Yardım bekle ya da §f!pes §7yaz");
    p.sendTitle("§4Bayıldın");

    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var q = hepsi.get(i);

        if (!q.isSame(p) && yakin(q, p, 30)) q.send("§c" + p.getName() + " yere yığıldı. §7Yanında §f!kaldir §7yaz.");
    }
}

function yatir(p)
{
    p.dismount();

    var s = p.getPosition();

    p.lockPosition(s.x, s.y, s.z);
    p.applyPotion(mappet.getPotion("blindness"), 60, 0, false);
}

function temizle(p)
{
    p.getStates().reset("rp_baygin");
    p.unlockPosition();
    p.removePotion(mappet.getPotion("blindness"));
}

function kaldir(p)
{
    temizle(p);
    p.setHp(KALKINCA_CAN);
    p.sendTitle("§aAyağa kalktın");
}

function oldur(p)
{
    temizle(p);                                                    // önce temizle: kill() da hasar olayı üretir
    p.kill();
}

// Saniyede bir: süreyi azalt, kaldırma sürüyorsa ilerlet
function say(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i);

        if (!baygin(p)) continue;
        if (p.getHp() <= 0) { temizle(p); continue; }              // başka bir yolla öldü

        var kalan = p.getStates().getNumber("rp_baygin") - 1;

        if (kalan <= 0) { oldur(p); continue; }

        p.getStates().setNumber("rp_baygin", kalan);
        yatir(p);
        p.sendActionBar("§c" + kalan + " saniye §7(vazgeçmek için §f!pes§7)");
        yardimIlerlet(c, p);
    }
}

function yardimIlerlet(c, p)
{
    var anahtar = "bayilma.yardim." + p.getUniqueId(), y = mappet.get(anahtar);

    if (!y) return;

    var q = c.getServer().getPlayer(y.ad);

    if (!q || !yakin(q, p, MENZIL) || baygin(q) || q.getHp() <= 0) { mappet.set(anahtar, null); return; }

    y.sn++;
    q.sendActionBar("§aKaldırılıyor: " + y.sn + "/" + KALDIRMA_SN);

    if (y.sn >= KALDIRMA_SN) { mappet.set(anahtar, null); kaldir(p); }
}

function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!kaldir" && m !== "!pes") return;

    c.cancel();

    if (m === "!pes" && baygin(p)) oldur(p);
    if (m === "!kaldir" && !baygin(p) && p.getHp() > 0) yardimBaslat(c, p);
}

function yardimBaslat(c, p)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var q = hepsi.get(i), anahtar = "bayilma.yardim." + q.getUniqueId();

        // Süren yardımı baştan başlatma: ikinci !kaldir sayacı sıfırlardı
        if (!baygin(q) || !yakin(p, q, MENZIL) || mappet.get(anahtar)) continue;

        mappet.set(anahtar, { ad: String(p.getName()), sn: 0 });
        p.send("§7" + q.getName() + " kaldırılıyor, " + KALDIRMA_SN + " saniye yanında kal.");
        return;
    }

    p.send("§7Yakında yardım bekleyen kimse yok.");
}
