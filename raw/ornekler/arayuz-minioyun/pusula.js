// PUSULA ŞERİDİ - Bakış yönüne göre kayan K-D-G-B şeridi ve işaretlenen noktaya yön.
// Kurulum: main -> tuş (aç/kapa), isaretle -> başka bir tuş (bulunduğun yeri işaretler, yeniden basınca siler),
//          giris -> player_login tetikleyicisi (açık bırakıldıysa girişte yeniden başlar).

var ADIM = 15;                               // şeritteki iki işaret arası derece
var YARIM = 6;                               // ortanın her iki yanındaki işaret sayısı
var ARALIK = 3;                              // kaç tick'te bir yenilensin

// Minecraft'ta yaw 0 güney, 90 batı, 180 kuzey, 270 doğudur
var HARF = { 0: "G", 45: "GB", 90: "B", 135: "KB", 180: "§cK", 225: "KD", 270: "D", 315: "GD" };

function dereceye(a) { return ((a % 360) + 360) % 360; }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("pusula_acik") === 1)
    {
        st.setNumber("pusula_acik", 0);
        p.sendActionBar("");
        return;
    }

    var jeton = Math.floor(Math.random() * 1000000000);

    st.setNumber("pusula_acik", 1);
    st.setNumber("pusula_jeton", jeton);
    dongu(c, String(p.getName()), jeton);
}

// Oyundan çıkınca döngü durur ama "açık" bilgisi kalır; girişte kaldığı yerden sürdür
function giris(c)
{
    var st = c.getSubject().getStates();

    if (st.getNumber("pusula_acik") !== 1) return;

    st.setNumber("pusula_acik", 0);
    main(c);
}

function isaretle(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates(), k = p.getPosition();

    if (st.has("pusula_hedef")) { st.reset("pusula_hedef"); p.send("§7İşaret silindi."); return; }

    st.setString("pusula_hedef", Math.floor(k.x) + "," + Math.floor(k.z));
    p.send("§eBu nokta işaretlendi: §f" + Math.floor(k.x) + ", " + Math.floor(k.z));
}

function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var st = p.getStates();

    if (st.getNumber("pusula_acik") !== 1 || st.getNumber("pusula_jeton") !== jeton) return;

    p.sendActionBar(serit(p, st.getString("pusula_hedef")));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton); });
}

function serit(p, hedef)
{
    var orta = Math.round(dereceye(p.getYaw()) / ADIM);
    var hedefSira = null, uzaklik = "";

    if (String(hedef) !== "")
    {
        var h = String(hedef).split(","), k = p.getPosition();
        var dx = Number(h[0]) + 0.5 - k.x, dz = Number(h[1]) + 0.5 - k.z;
        var fark = dereceye(Math.atan2(-dx, dz) * 180 / Math.PI) / ADIM - orta;

        // En kısa dönüş yönü: -12 ile 12 arası; şeridin dışındaysa kenara yapıştır
        fark = ((Math.round(fark) + 36) % 24) - 12;
        hedefSira = Math.max(-YARIM, Math.min(YARIM, fark));
        uzaklik = " §e" + Math.round(Math.sqrt(dx * dx + dz * dz)) + "m";
    }

    var s = "";

    for (var i = -YARIM; i <= YARIM; i++)
    {
        var yazi = HARF[dereceye((orta + i) * ADIM)];
        var renk = i === 0 ? "§f§l" : (Math.abs(i) > 3 ? "§8" : "§7");

        if (i === hedefSira) s += "§e♦ ";
        else s += renk + (yazi ? yazi : ".") + " ";
    }

    return "§8[ " + s + "§8]" + uzaklik;
}
