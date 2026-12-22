// ZAMANLAMA ÇUBUĞU - Gidip gelen imleç yeşildeyken bas. Kilit açma, balık tutma ve demircilik için ortak parça.
// Kurulum: kilit ve balik fonksiyonlarını ayrı bloklara ya da eşyalara bağla. Kendi işini OYUN tablosuna ekle.

// tur: kaç kez tutturmalı, bolge: yeşil alanın yüzdesi, sure: bir gidişin süresi (ms), hak: hata hakkı
var OYUN = {
    kilit: { ad: "Kilit açma", tur: 3, bolge: 14, sure: 1100, hak: 2,
        kazan: function (c, p) { p.send("§aKilit açıldı."); },
        kaybet: function (c, p) { p.send("§cMaymuncuk kırıldı."); } },
    balik: { ad: "Balık tutma", tur: 1, bolge: 20, sure: 800, hak: 0,
        kazan: function (c, p) { p.giveItem(mappet.createItem("minecraft:fish")); p.send("§aBalık yakaladın!"); },
        kaybet: function (c, p) { p.send("§7Balık kaçtı."); } }
};
var W = 240;                                 // çubuk genişliği
var ARALIK = 2;                              // çizim aralığı (tick)

function kilit(c) { basla(c, "kilit"); }

function balik(c) { basla(c, "balik"); }

function oku(ad)
{
    var ham = mappet.get("zaman." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("zaman." + ad, JSON.stringify(s)); }

function basla(c, id)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var o = OYUN[id], ad = String(p.getName());
    var s = { id: id, tur: 0, hak: o.hak, bas: Date.now(), yesil: rastgeleYer(o), jeton: String(Math.random()) };
    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.7).wh(W + 20, 62).anchor(0.5).rect(0, 0, W + 20, 62, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, -W / 2).ry(0.7, -25).wh(W, 12).labelAnchor(0.5, 0.5);
    ui.graphics().id("cubuk").rx(0.5, -W / 2).ry(0.7, -9).wh(W, 16);
    ui.button("BAS (boşluk)").id("bas").rx(0.5, -60).ry(0.7, 11).wh(120, 16).background(0x2f6fde);
    ui.getCurrent().keybind(57, "bas", "Bas");       // 57: boşluk tuşu
    p.openUI(ui);
    yaz(ad, s);
    ciz(c, ad, s.jeton);
}

function rastgeleYer(o) { return Math.floor(Math.random() * (100 - o.bolge)); }

// İmlecin yeri (0-100) yalnızca geçen süreden hesaplanır: çizim ve denetim aynı sonucu bulur
function imlec(s, simdi)
{
    var t = ((simdi - s.bas) / OYUN[s.id].sure) % 2;

    return (t < 1 ? t : 2 - t) * 100;
}

function ciz(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !s || s.jeton !== jeton) return;

    var g = ctx.get("cubuk"), o = OYUN[s.id];

    g.removeAll();
    g.rect(0, 0, W, 16, 0xff2b3344);
    g.rect(Math.round(s.yesil * W / 100), 0, Math.round(o.bolge * W / 100), 16, 0xff2f8f5b);
    g.rect(Math.round(imlec(s, Date.now()) * (W - 3) / 100), -2, 3, 20, 0xffffffff);
    ctx.get("bilgi").label("§l" + o.ad + "§r  " + s.tur + " / " + o.tur + "   §7Hata hakkı: " + s.hak);
    ctx.sendToPlayer();
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { ciz(x, ad, jeton); });
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || !s || s.jeton === "") return;

    if (ctx.isClosed()) { bitir(c, p, s, false); return; }       // ESC ile kaçmak da kayıp sayılır
    if (String(ctx.getLast()) !== "bas" && String(ctx.getHotkey()) !== "bas") return;

    var o = OYUN[s.id], yer = imlec(s, Date.now());
    var oldu = yer >= s.yesil - 1 && yer <= s.yesil + o.bolge + 1;

    p.playStaticSound(oldu ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.7, oldu ? 1.2 + s.tur * 0.2 : 0.6);

    if (oldu) s.tur++;
    else s.hak--;

    if (s.tur >= o.tur || s.hak < 0) { bitir(c, p, s, oldu); return; }

    s.yesil = rastgeleYer(o);                // her basıştan sonra yeşil alan yer değiştirir
    yaz(ad, s);
}

function bitir(c, p, s, kazandi)
{
    s.jeton = "";                            // çizim döngüsünü durdurur, ikinci kez bitmeyi önler
    yaz(String(p.getName()), s);

    if (!p.getUIContext() || !p.getUIContext().isClosed()) p.closeUI();

    if (kazandi) OYUN[s.id].kazan(c, p);
    else OYUN[s.id].kaybet(c, p);
}
