// BAŞVURU FORMU - Oyuncu formu doldurur, alanlar denetlenir; yetkili onaylar ya da reddeder.
// Kurulum: main  -> oyuncuların açacağı form (tuş, NPC ya da sohbet komutu)
//          incele -> yetkililerin açacağı liste
//          giris  -> player_login tetikleyicisi (sonucu çevrimdışıyken çıkanlara söyler)

var YETKILILER = ["yetkili1", "yetkili2"];           // küçük harfle
var DENEYIM = ["Yeni başladım", "1-6 ay", "6 ay - 2 yıl", "2 yıldan fazla"];
var EN_AZ_YAZI = 20;                                 // "neden" alanının en az harf sayısı
var W = 280, H = 214;

function hepsi(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString("basvurular"))) || []; }
    catch (e) { return []; }
}

function hepsiniYaz(c, liste) { c.getServer().getStates().setString("basvurular", JSON.stringify(liste)); }

function kendi(liste, ad)
{
    for (var i = 0; i < liste.length; i++) if (liste[i].ad === ad) return liste[i];

    return null;
}

function pencere(ui, baslik)
{
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.rect(0, 0, W, H, 0xf01b1f2a);
    g.rect(0, 0, W, 20, 0xff27406b);
    g.text("§l" + baslik, 10, 6, 0xffffffff);
}

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var onceki = kendi(hepsi(c), String(p.getName()));

    if (onceki && onceki.durum === "bekliyor") { p.send("§eBaşvurun inceleniyor."); return; }
    if (onceki && onceki.durum === "onay") { p.send("§aBaşvurun zaten onaylandı."); return; }

    var ui = mappet.createUI(c, "formIsle").background();

    pencere(ui, "BAŞVURU FORMU");
    yer(ui.label("Yaş").color(0xb8c0d0), 12, 28, 60, 10);
    yer(ui.trackpad(16).id("yas").limit(7, 99, true), 12, 40, 60, 18);
    yer(ui.label("Discord adı").color(0xb8c0d0), 84, 28, 100, 10);
    yer(ui.textbox("", 32).id("discord"), 84, 40, 184, 18);
    yer(ui.label("Deneyim").color(0xb8c0d0), 12, 64, 100, 10);
    yer(ui.stringList(DENEYIM, 0).id("deneyim").background(0xff141822), 12, 76, 110, 66);
    yer(ui.label("Neden katılmak istiyorsun?").color(0xb8c0d0), 134, 64, 140, 10);
    yer(ui.textarea("").id("neden").updateDelay(300), 134, 76, 134, 66);
    yer(ui.toggle("Kuralları okudum, kabul ediyorum", false).id("kural"), 12, 150, 256, 14);
    yer(ui.label("").id("hata").color(0xff6b5e), 12, 168, 256, 12);
    yer(ui.button("Gönder").id("gonder").background(0x2e7d32), 12, 186, 126, 20);
    yer(ui.button("Vazgeç").id("vazgec").background(0x4a5060), 142, 186, 126, 20);

    p.openUI(ui, true);                              // true: ilk değerler veride hazır olsun
}

// İlk hatayı döndürür; hata yoksa boş yazı
function denetle(f)
{
    if (f.yas < 13) return "En az 13 yaşında olmalısın.";
    if (f.discord.length < 2) return "Discord adını yaz.";
    if (f.neden.length < EN_AZ_YAZI) return "Neden alanı çok kısa (" + f.neden.length + "/" + EN_AZ_YAZI + ").";
    if (!f.kural) return "Kuralları kabul etmelisin.";

    return "";
}

function formIsle(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "vazgec") { p.closeUI(); return; }
    if (son !== "gonder") return;                    // yazı yazarken de buraya gelinir

    var d = ctx.getData();
    var f = {
        ad: String(p.getName()), yas: d.getInt("yas"), kural: d.getBoolean("kural"),
        discord: String(d.getString("discord")).trim().substring(0, 32), deneyim: String(d.getString("deneyim")).substring(0, 32),
        neden: String(d.getString("neden")).replace(/\s+/g, " ").trim().substring(0, 200),
        durum: "bekliyor", bildirildi: false
    };
    var hata = denetle(f);

    if (hata !== "") { ctx.get("hata").label(hata); return; }

    var liste = hepsi(c).filter(function (b) { return b.ad !== f.ad; });

    liste.push(f);
    hepsiniYaz(c, liste);
    p.closeUI();
    p.send("§aBaşvurun alındı. Sonuç burada bildirilecek.");
}

function bekleyenler(liste) { return liste.filter(function (b) { return b.durum === "bekliyor"; }); }

function incele(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || YETKILILER.indexOf(String(p.getName()).toLowerCase()) < 0) return;

    var bekleyen = bekleyenler(hepsi(c));

    if (bekleyen.length === 0) { p.closeUI(); p.send("§7Bekleyen başvuru yok."); return; }

    var ui = mappet.createUI(c, "inceleIsle").background();
    var adlar = bekleyen.map(function (b) { return b.ad; });

    pencere(ui, "BAŞVURULAR (" + bekleyen.length + ")");
    yer(ui.stringList(adlar, 0).id("secili").background(0xff141822), 12, 28, 90, 150);
    yer(ui.text(ozet(bekleyen[0])).id("ozet"), 112, 30, 158, 148);
    yer(ui.button("Onayla").id("onay").background(0x2e7d32), 12, 186, 126, 20);
    yer(ui.button("Reddet").id("red").background(0x9b2c2c), 142, 186, 126, 20);
    p.openUI(ui, true);
}

// Menü yazılarında "[" renk kodu işaretine döner; oyuncunun yazdığı "[" ters bölüyle korunur
function duz(t) { return t.replace(/\[/g, "\\["); }

function ozet(b)
{
    return "§f" + b.ad + " §7(" + b.yas + ")\n§9" + duz(b.discord) + "\n§7Deneyim: §f" + b.deneyim + "\n\n§7" + duz(b.neden);
}

function inceleIsle(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var liste = hepsi(c);
    var b = kendi(liste, String(ctx.getData().getString("secili")));

    if (!b) return;
    if (son === "secili") { ctx.get("ozet").label(ozet(b)); return; }
    if (son !== "onay" && son !== "red") return;

    if (b.durum !== "bekliyor") { incele(c); return; }       // başka bir yetkili önce davranmış

    b.durum = son;

    var oyuncu = c.getServer().getPlayer(b.ad);

    if (oyuncu) { bildir(oyuncu, b); b.bildirildi = true; }

    hepsiniYaz(c, liste);
    incele(c);                                       // listeyi yenile
}

function bildir(p, b) { p.send(b.durum === "onay" ? "§aBaşvurun onaylandı!" : "§cBaşvurun reddedildi."); }

function giris(c)
{
    var p = c.getSubject();
    var liste = hepsi(c);
    var b = kendi(liste, String(p.getName()));

    if (!b || b.durum === "bekliyor" || b.bildirildi) return;

    bildir(p, b);
    b.bildirildi = true;
    hepsiniYaz(c, liste);
}
