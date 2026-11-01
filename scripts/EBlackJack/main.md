# EBlackJack.js — main() (satır 162)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var states = c.getSubject().getStates();
    states.setString("bakiye", "1000");
    states.setString("bahis", "0");
    states.setString("durum", "bahis");
    states.setString("oyuncu_el", "");
    states.setString("krupiye_el", "");
    states.setString("deste", "");
    states.setString("mesaj", "Bahis sec ve DEAL'e bas!");
    states.setString("mesaj_renk", "" + _BLUE);

    var ui = mappet.createUI(c, "handler").background().notClosable();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var cikis = ui.icon("close").id("kapat");
    var hitBtn   = ui.button("HIT").id("hit");
    var standBtn = ui.button("STAND").id("stand");
    var yeniBtn  = ui.button("YENİ EL").id("yeni");

    panel.rxy(0.5, 0.5).wh(460, 380).anchor(0.5);
    click.rxy(0.5, 0.5).wh(460, 380).anchor(0.5);
    cikis.rx(0.5, 208).ry(0.5, -187).wh(20, 20).tooltip("Kapat", 1);

    hitBtn.rx(0.5, -160).ry(0.5, 155).wh(80, 26).visible(false);
    standBtn.rx(0.5, -70).ry(0.5, 155).wh(80, 26).visible(false);
    yeniBtn.rx(0.5, 20).ry(0.5, 155).wh(90, 26).visible(false);

    // ilk çizim
    panel.rect(0, 0, 460, 380, _BG);
    panel.gradient(0, 0, 460, 380, 0xff0a1a0a, 0xff051005);
    panel.rect(0, 0, 460, 36, _PANEL);
    panel.rect(0, 35, 460, 2, _LINE);
    panel.text("♠ E-BLACKJACK ♠", 230, 10, _GREEN, 0.5, 0.0);
    panel.text("Bakiye: $1000", 450, 10, _GOLD, 1.0, 0.0);
    panel.text("Bahis: $0", 10, 10, _BLUE, 0.0, 0.0);
    panel.rect(10, 310, 440, 60, _PANEL2);
    panel.rect(10, 310, 440, 2, _LINE);
    panel.text("Bahis Sec:", 230, 318, _TEXT, 0.5, 0.0);
```
