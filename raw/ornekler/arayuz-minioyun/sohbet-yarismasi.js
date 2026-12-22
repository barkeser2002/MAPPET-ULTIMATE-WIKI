// SOHBET YARIŞMASI - Karışık harf, hesap ya da hızlı yazma sorusu; sohbete ilk doğru cevabı yazan kazanır.
// Kurulum: sohbet -> player_chat tetikleyicisi, main -> yetkilinin tuşu (hemen soru sorar).
// İsteğe bağlı tuşlar: otomatik (belirli aralıkla sorar, yeniden basınca durur), puanlar, iptal.

var YETKILILER = ["yetkili1"];               // küçük harfle
var SURE = 30;                               // bir soruya tanınan süre (saniye)
var ARALIK_DK = 10;                          // otomatik açıkken iki soru arası (dakika)
var ODUL = { esya: "minecraft:emerald", adet: 1 };   // adet 0: yalnızca puan
var KELIME = ["KAZMA", "ELMAS", "KÖPRÜ", "ÖRÜMCEK", "KIZILTAŞ", "SANDIK", "MEŞALE", "BALIKÇI", "DEĞİRMEN", "PUSULA"];
var CUMLE = ["Gece olmadan eve dön", "Elmas on birinci katta", "Lavın yanında dikkatli yürü", "Kapıyı arkandan kapat"];

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function sec(d) { return d[Math.floor(Math.random() * d.length)]; }

/* ---- Soru türleri: her biri { soru, cevap } döner. Yeni tür eklemek için listeye bir fonksiyon koy. ---- */

function karisikHarf()
{
    var kelime = sec(KELIME), harf = kelime.split(""), karisik = kelime;

    while (karisik === kelime)               // rastgele aynı sıra çıkarsa yeniden karıştır
    {
        for (var i = harf.length - 1; i > 0; i--)
        {
            var k = Math.floor(Math.random() * (i + 1)), t = harf[i];

            harf[i] = harf[k];
            harf[k] = t;
        }

        karisik = harf.join("");
    }

    return { soru: "Harfleri sırala: §b" + harf.join(" "), cevap: kelime };
}

function hesap()
{
    var a = 3 + Math.floor(Math.random() * 10), b = 3 + Math.floor(Math.random() * 10), d = Math.floor(Math.random() * 30);

    return { soru: "Hesapla: §b" + a + " x " + b + " + " + d, cevap: String(a * b + d) };
}

function hizliYaz()
{
    var t = sec(CUMLE);

    return { soru: "İlk yazan kazanır: §b" + t, cevap: t };
}

var TUR = [karisikHarf, hesap, hizliYaz];

/* ---- Yarışma ---- */

function oku()
{
    var ham = mappet.get("sohbet.soru");

    return ham ? JSON.parse(String(ham)) : null;
}

function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (!sor(c)) p.send("§eZaten açık bir soru var.");
}

function sor(c)
{
    if (oku()) return false;

    var s = sec(TUR)();

    s.bas = Date.now();
    s.jeton = String(Math.random());
    mappet.set("sohbet.soru", JSON.stringify(s));
    c.send("§6§lYARIŞMA §f" + s.soru + " §7(" + SURE + " sn)");

    var jeton = s.jeton;

    c.scheduleScript(SURE * 20, function (x) { sureDoldu(x, jeton); });
    return true;
}

function sureDoldu(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;     // bilinmiş ya da iptal edilmiş

    mappet.set("sohbet.soru", null);
    c.send("§6§lYARIŞMA §7Bilen çıkmadı. Cevap: §f" + s.cevap);
}

// Türkçe klavyesi olmayan da kazanabilsin: "KIZILTAŞ" ile "kiziltas" aynı sayılır
function sade(t)
{
    return String(t).trim().replace(/İ|I/g, "i").toLowerCase()
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/\s+/g, " ");
}

function sohbet(c)
{
    var s = oku();                           // soru yokken her mesajda yalnızca bu satır çalışır

    if (!s) return;

    var p = c.getSubject();

    if (sade(c.getValue("message") || "") !== sade(s.cevap)) return;

    mappet.set("sohbet.soru", null);         // önce kapat: aynı anda yazan ikinci oyuncu kazanamaz
    c.cancel();                              // mesaj görünmesin, duyuru onun yerine geçer

    var ad = String(p.getName()), puan = puanEkle(c, ad), sn = Math.round((Date.now() - s.bas) / 100) / 10;

    c.send("§6§lYARIŞMA §a" + ad + " §f" + sn + " saniyede bildi: §e" + s.cevap + " §7(toplam " + puan + " puan)");
    p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.3);

    if (ODUL.adet > 0) p.giveItem(mappet.createItem(ODUL.esya, ODUL.adet));
}

/* ---- Puan tablosu: sunucu durumunda tek JSON, yeniden başlatınca silinmez ---- */

function tablo(c)
{
    var ham = String(c.getServer().getStates().getString("sohbet_puan") || "");

    return ham === "" ? {} : JSON.parse(ham);
}

function puanEkle(c, ad)
{
    var t = tablo(c);

    t[ad] = (t[ad] || 0) + 1;
    c.getServer().getStates().setString("sohbet_puan", JSON.stringify(t));
    return t[ad];
}

function puanlar(c)
{
    var t = tablo(c), s = [], p = c.getSubject();

    for (var ad in t) s.push([ad, t[ad]]);

    s.sort(function (a, b) { return b[1] - a[1]; });
    p.send("§6§lEn çok bilenler");

    for (var i = 0; i < Math.min(5, s.length); i++) p.send("§7" + (i + 1) + ". §f" + s[i][0] + " §e" + s[i][1]);
}

/* ---- Otomatik soru ---- */

function otomatik(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;

    var acik = !mappet.get("sohbet.oto"), jeton = acik ? String(Math.random()) : null;

    mappet.set("sohbet.oto", jeton);         // jeton değişince eski sayaç kendiliğinden biter
    p.send(acik ? "§aOtomatik sorular açık: " + ARALIK_DK + " dakikada bir." : "§eOtomatik sorular kapalı.");

    if (acik) otoDongu(c, jeton);
}

function otoDongu(c, jeton)
{
    if (String(mappet.get("sohbet.oto")) !== jeton) return;

    if (c.getServer().getAllPlayers().size() > 0) sor(c);

    c.scheduleScript(ARALIK_DK * 60 * 20, function (x) { otoDongu(x, jeton); });
}

function iptal(c)
{
    if (!yetkiliMi(c.getSubject()) || !oku()) return;

    mappet.set("sohbet.soru", null);
    c.send("§6§lYARIŞMA §7Soru iptal edildi.");
}
