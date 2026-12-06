# test.js — aksiyonPaint() (satır 3555)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](aksiyonPaint-2.md)

```javascript
// =====================================================================
//  CIZIM AKSIYONLARI
// =====================================================================
function aksiyonPaint(c, p, act, st, mx, my, btn) {
    if (act.indexOf("paint_tool:") === 0) {
        var alet = act.substring(11);
        if (alet !== "firca" && alet !== "silgi" && alet !== "doldur" && alet !== "cizgi" && alet !== "secici") alet = "firca";
        ss(p, "pc_paint_alet", alet);
        ss(p, "pc_paint_bas", "");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("paint_brush:") === 0) {
        var b = parseInt(act.substring(12), 10);
        if (isNaN(b) || b < 1 || b > 3) b = 1;
        ss(p, "pc_paint_firca", b);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("paint_color:") === 0) {
        var renk = parseInt(act.substring(12), 10);
        if (isNaN(renk)) renk = 0xff1a1a1a;
        ss(p, "pc_paint_renk", renk);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "paint_undo") {
        resimGeriAl(p);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "paint_redo") {
        resimIleriAl(p);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "paint_clear") {
        modalAc(p, "paint_clear", "", "");
        yenidenAc(c, p);
        return;
    }

    if (act === "paint_new") {
        if (st.app === "gallery") {
            setApp(p, "paint");
            undoPush(p, tuvalAl(p));
            tuvalYaz(p, bosTuval());
            ss(p, "pc_paint_baslik", "");
            ss(p, "pc_paint_bas", "");
            toast(p, "Yeni tuval hazir.");
            yenidenAc(c, p);
            return;
        }
```
