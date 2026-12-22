# simbiyort.js — main() (satır 149)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();

    if (!s.isPlayer()) return;

    var ui = mappet.createUI(c, "panel").background();

    var head = ui.label("[l[5S İ M B İ Y O T[r").id("head");
    head.rxy(0.5, 0.20).wh(230, 20).anchor(0.5);
    head.labelAnchor(0.5);

    var inf = ui.label(info(s)).id("info");
    inf.rxy(0.5, 0.26).wh(230, 20).anchor(0.5);
    inf.labelAnchor(0.5);

    btn(ui, "Bağ Kur", "bond", 0.495, 0.33, 112, 1, 0x4a1a7a);
    btn(ui, "Ayrıl", "leave", 0.505, 0.33, 112, 0, 0x5a1a1a);
    btn(ui, "Kontrol Al / Bırak", "control", 0.495, 0.40, 112, 1, 0x6a1040);
    btn(ui, "Öfke", "rage", 0.505, 0.40, 112, 0, 0x8a1010);
    btn(ui, "Karanlık Dalga", "wave", 0.495, 0.47, 112, 1, 0x2a2a6b);
    btn(ui, "Durumu Yenile", "refresh", 0.505, 0.47, 112, 0, 0x333333);

    var tb = ui.textbox().id("whisper").tooltip("Konağa fısılda...");
    tb.rxy(0.5, 0.55).wh(230, 18).anchor(0.5);
    tb.maxLength(120);

    btn(ui, "Fısılda", "say", 0.5, 0.62, 230, 0.5, 0x3b1d6b);

    var st = ui.label("[7Hazır.").id("status");
    st.rxy(0.5, 0.70).wh(260, 20).anchor(0.5);
    st.labelAnchor(0.5);

    s.openUI(ui);
}
```
