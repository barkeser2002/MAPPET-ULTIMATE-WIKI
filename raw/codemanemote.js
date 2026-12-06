// =====================================================================
//  EMOTE MENUSU v2 (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (menuyu acar), handler (UI)
//  Her emote "mp event trigger <oyuncu> <olay>" calistirir.
// ---------------------------------------------------------------------
//  v1'e gore: tiklama koordinat hesabi yerine gercek butonlar (hover,
//  dokunmatik), emote listesi tek yerden ayarlaniyor, bos slotlar
//  pasif gorunuyor, kapat ikonu calisiyor.
// =====================================================================

// olay: "" ise buton pasif (bos slot)
var EMOTELAR = [
    { ad: "Yat", olay: "Yat" },
    { ad: "Kalk", olay: "Kalk" },
    { ad: "Otur", olay: "Otur" },
    { ad: "İşaret", olay: "Isaret" },
    { ad: "Boş Slot 1", olay: "" },
    { ad: "Boş Slot 2", olay: "" }
];

var W = 140, BTN_W = 110, BTN_H = 20, ARA = 5, UST = 32;
var H = UST + EMOTELAR.length * (BTN_H + ARA) + 6;

function R(n) { return Math.round(n); }
function konum(comp, x, y, w, h) { comp.rx(0.5, R(x - W / 2)).ry(0.5, R(y - H / 2)).wh(R(w), R(h)); return comp; }

function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();
    try { ui.transition("zoom", 160); } catch (eT) {}

    var g = konum(ui.graphics().id("em_bg"), 0, 0, W, H);
    g.shadow(0, 0, W, H, 0x88000000, 0x00000000, 10);
    g.gradient(0, 0, W, H, 0xdd1a1a2e, 0xdd16213e);
    var kenar = 0xffe94560;
    g.rect(0, 0, W, 2, kenar);
    g.rect(0, H - 2, W, 2, kenar);
    g.rect(0, 0, 2, H, kenar);
    g.rect(W - 2, 0, 2, H, kenar);
    g.text("§lEmote Menü", R(W / 2), 9, 0xffffffff, 0.5, 0);
    g.rect(R(W / 2 - 35), 22, 70, 1, kenar);

    var bx = (W - BTN_W) / 2;
    for (var i = 0; i < EMOTELAR.length; i++) {
        var e = EMOTELAR[i], aktif = !!e.olay;
        var b = konum(ui.button(e.ad).id("em_" + i), bx, UST + i * (BTN_H + ARA), BTN_W, BTN_H);
        b.background(aktif ? 0x0f3460 : 0x15172a);
        b.color(aktif ? 0xffffff : 0x6b6f8a);
        if (aktif) b.hover("pulse").click("pulse");
    }
    konum(ui.icon("close").id("em_kapat"), W - 18, 4, 14, 14);

    p.openUI(ui);
}

function handler(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var last = String(uc.getLast() || "");

    if (last === "em_kapat") { p.closeUI(); return; }
    if (last.indexOf("em_") !== 0) return;
    var e = EMOTELAR[Number(last.substring(3))];
    if (!e || !e.olay) return; // bos slot: menu acik kalir

    c.executeCommand("mp event trigger " + p.getName() + " " + e.olay);
    p.closeUI();
}