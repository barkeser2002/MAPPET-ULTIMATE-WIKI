// BİLGİ ÇUBUĞU - Aksiyon çubuğunda can, açlık, yön, konum ve oyun saati.
// Kurulum: main -> tuş (aç/kapa), giris -> player_login tetikleyicisi (açık kaldıysa sürdürür).

var PARCALAR = ["can", "aclik", "yon", "konum", "saat"];    // istemediğini sil, sırasını değiştir
var ARALIK = 10;                             // tick; aksiyon çubuğu 60 tick ekranda kalır
var YONLER = ["Güney", "Güneybatı", "Batı", "Kuzeybatı", "Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu"];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("bilgi_acik") === 1)
    {
        st.setNumber("bilgi_acik", 0);
        p.sendActionBar("");
        p.send("§7Bilgi çubuğu kapandı.");
        return;
    }

    st.setNumber("bilgi_acik", 1);
    baslat(c, p);
}

function giris(c)
{
    var p = c.getSubject();

    if (p.getStates().getNumber("bilgi_acik") === 1) baslat(c, p);
}

function baslat(c, p)
{
    var jeton = Math.floor(Math.random() * 1000000000);

    p.getStates().setNumber("bilgi_jeton", jeton);           // eski döngü bunu görünce durur
    dongu(c, String(p.getName()), jeton);
}

function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;                                          // çıktı; giriste yeniden başlar

    var st = p.getStates();

    if (st.getNumber("bilgi_acik") !== 1 || st.getNumber("bilgi_jeton") !== jeton) return;

    var yazi = [];

    for (var i = 0; i < PARCALAR.length; i++) yazi.push(parca(p, PARCALAR[i]));

    p.sendActionBar(yazi.join(" §8| "));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton); });
}

function parca(p, tur)
{
    if (tur === "can")
    {
        var oran = p.getHp() / p.getMaxHp();

        return (oran > 0.5 ? "§a" : (oran > 0.25 ? "§e" : "§c")) + Math.ceil(p.getHp()) + " can";
    }

    if (tur === "aclik") return "§6" + p.getHunger() + " tokluk";
    if (tur === "yon") return "§b" + YONLER[((Math.round(p.getYaw() / 45) % 8) + 8) % 8];

    if (tur === "konum")
    {
        var k = p.getPosition();

        return "§f" + Math.floor(k.x) + " " + Math.floor(k.y) + " " + Math.floor(k.z);
    }

    // Oyun günü 24000 tick'tir ve 0 değeri sabah 06:00'dır
    var dk = Math.floor(((Number(p.getWorld().getTime()) + 6000) % 24000) * 60 / 1000);
    var sa = Math.floor(dk / 60);

    dk = dk % 60;

    return "§7" + (sa < 10 ? "0" : "") + sa + ":" + (dk < 10 ? "0" : "") + dk;
}
