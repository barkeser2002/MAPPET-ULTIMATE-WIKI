# test.js — aksiyonPaint() (satır 3555)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](aksiyonPaint.md) · [sonraki](aksiyonPaint-3.md)

```javascript
        if (tuvalDolu(tuvalAl(p))) {
            modalAc(p, "paint_new", "", "");
            yenidenAc(c, p);
        } else {
            undoPush(p, tuvalAl(p));
            tuvalYaz(p, bosTuval());
            ss(p, "pc_paint_bas", "");
            toast(p, "Tuval temizlendi.");
            yerindeCiz(c, p, durumOku(p));
        }
        return;
    }

    if (act === "paint_gallery") {
        setApp(p, "gallery");
        yenidenAc(c, p);
        return;
    }

    if (act === "paint_save") {
        var def = trim(st.paintBaslik);
        if (!def) def = "Cizim " + tarihStr() + " " + saatStr(st.ayar);
        modalAc(p, "paint_save", "", def);
        yenidenAc(c, p);
        return;
    }

    if (act === "paint_px") {
        var gx = Math.floor((mx - 180) / CONFIG.tuvalPx);
        var gy = Math.floor((my - 94) / CONFIG.tuvalPx);
        if (gx < 0 || gx >= CONFIG.tuvalW || gy < 0 || gy >= CONFIG.tuvalH) return;

        var grid = tuvalAl(p);
        var alet2 = st.paintAlet;
        if (btn === 1) alet2 = "silgi";

        if (alet2 === "secici") {
            ss(p, "pc_paint_renk", grid[gy][gx]);
            toast(p, "Renk secildi.");
            yerindeCiz(c, p, durumOku(p));
            return;
        }

        if (alet2 === "cizgi") {
            if (!st.paintBas) {
                ss(p, "pc_paint_bas", String(gx) + ":" + String(gy));
                toast(p, "Simdi ikinci noktaya tikla.");
                yerindeCiz(c, p, durumOku(p));
                return;
            }
            var bp = st.paintBas.split(":");
            var bx = parseInt(bp[0], 10);
            var by = parseInt(bp[1], 10);
            if (isNaN(bx) || isNaN(by)) { bx = gx; by = gy; }
            undoPush(p, grid);
```
