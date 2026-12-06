# test.js — aksiyonGaleri() (satır 3688)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GALERI AKSIYONLARI
// =====================================================================
function aksiyonGaleri(c, p, act, st) {
    if (act.indexOf("galeri_open:") === 0) {
        ss(p, "pc_galeri_sec", act.substring(12));
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("galeri_pg:") === 0) {
        var yon = act.substring(10);
        var max = Math.max(0, Math.ceil(galeriAl(p).length / 6) - 1);
        var sy = st.galeriSayfa + (yon === "+" ? 1 : -1);
        ss(p, "pc_galeri_sayfa", clamp(sy, 0, max));
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("galeri_edit:") === 0) {
        var id = act.substring(12);
        if (galeriYukle(p, id)) {
            setApp(p, "paint");
            toast(p, "Cizim duzenlemeye acildi.");
            yenidenAc(c, p);
        }
        return;
    }

    if (act.indexOf("galeri_rename:") === 0) {
        var id2 = act.substring(14);
        var g = galeriBul(p, id2);
        if (g) {
            modalAc(p, "galeri_rename", id2, g.ad);
            yenidenAc(c, p);
        }
        return;
    }

    if (act.indexOf("galeri_del:") === 0) {
        modalAc(p, "galeri_del", act.substring(11), "");
        yenidenAc(c, p);
        return;
    }
}
```
