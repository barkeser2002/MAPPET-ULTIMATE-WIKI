// YAZI YARIŞI - Cümleyi hatasız ve hızlı yaz; dakikada kelime ve doğruluk hesaplanır.
// Kurulum: main fonksiyonunu bir tuşa bağla. En iyi hızlar "enIyiler" fonksiyonuyla sohbete yazılır.

var CUMLE = [
    "Maden ocağında elmas ararken lavın sesini dinle.",
    "Gece olmadan önce evine dön ve kapını kapat.",
    "Eski köprünün altında saklı bir sandık var.",
    "Çiftçi buğdayı biçti, değirmenci unu öğüttü.",
    "Rüzgar kuzeyden esince gemiler limana sığındı."
];
var W = 320;

function oku(ad)
{
    var ham = mappet.get("yazi." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("yazi." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var cumle = CUMLE[Math.floor(Math.random() * CUMLE.length)];
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(6, 12);

    kutu.getCurrent().rxy(0.5, 0.5).wh(W, 118).anchor(0.5);
    kutu.label("§lYazı yarışı").h(12);
    kutu.label("§7" + cumle).id("cumle").h(14);
    kutu.textbox("", 120).id("metin").h(20).updateDelay(0);          // her harf hemen sunucuya gider
    kutu.label("İlk harfle süre başlar").id("durum").h(14).color(0xaab2c4);
    kutu.button("Yeni cümle").id("yeni").h(18).background(0x3a4252);
    p.openUI(ui);
    yaz(String(p.getName()), { cumle: cumle, bas: 0, hata: 0, onceki: 0, bitti: false });
}

// Baştan kaç harf doğru yazılmış
function dogruSayisi(cumle, metin)
{
    var n = 0;

    while (n < metin.length && metin.charAt(n) === cumle.charAt(n)) n++;

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }
    if (son !== "metin" || s.bitti) return;

    var metin = String(ctx.getData().getString("metin")), n = dogruSayisi(s.cumle, metin);

    if (metin.length > s.onceki + 3) { main(c); return; }    // yapıştırma: yeni cümleyle baştan
    if (s.bas === 0) s.bas = Date.now();
    if (metin.length > n && metin.length > s.onceki) s.hata++;       // silerken hata sayma

    s.onceki = metin.length;

    // Yeşil: doğru, kırmızı: yanlış yazılan yer, gri: kalan
    var yanlis = Math.min(s.cumle.length, metin.length);

    ctx.get("cumle").label("§a" + s.cumle.substring(0, n) + "§c" + s.cumle.substring(n, yanlis) + "§7" + s.cumle.substring(Math.max(n, yanlis)));

    var dakika = Math.max(0.5, (Date.now() - s.bas) / 1000) / 60;
    var hiz = Math.round(n / 5 / dakika);    // bir kelime = 5 harf sayılır

    if (metin === s.cumle)
    {
        var puan = Math.max(0, Math.round(100 - s.hata * 100 / s.cumle.length));

        s.bitti = true;
        ctx.get("durum").label("§aBitti! " + hiz + " kelime/dk, doğruluk %" + puan);
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.3);
        rekorYaz(c, ad, hiz);
    }
    else if (s.onceki > 1) ctx.get("durum").label((metin.length > n ? "§cHatayı düzelt" : "Güzel") + "  §7" + hiz + " kelime/dk");

    yaz(ad, s);
}

// Herkesin en iyi hızı sunucu durumunda tek JSON olarak durur
function tablo(c)
{
    var ham = String(c.getServer().getStates().getString("yazi_rekor") || "");

    return ham === "" ? {} : JSON.parse(ham);
}

function rekorYaz(c, ad, hiz)
{
    var t = tablo(c);

    if (t[ad] && t[ad] >= hiz) return;

    t[ad] = hiz;
    c.getServer().getStates().setString("yazi_rekor", JSON.stringify(t));
}

function enIyiler(c)
{
    var t = tablo(c), s = [];

    for (var ad in t) s.push([ad, t[ad]]);

    s.sort(function (a, b) { return b[1] - a[1]; });
    c.getSubject().send("§eEn hızlı yazanlar");

    for (var i = 0; i < Math.min(5, s.length); i++) c.getSubject().send("§7" + (i + 1) + ". §f" + s[i][0] + " §a" + s[i][1] + " kelime/dk");
}
