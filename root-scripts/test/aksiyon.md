# test.js — aksiyon() (satır 3227)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  AKSIYON DAGITICI
// =====================================================================
function aksiyon(c, p, act, st, mx, my, btn) {
    if (!act) return;
    if (act === "overlay_block") return;

    if (act === "overlay_close" || act === "kapat" || act === "masaustu" ||
        act === "start" || act === "bildirim" || act === "about" ||
        act.indexOf("app:") === 0 || act.indexOf("ctx_") === 0 ||
        act.indexOf("notif_") === 0 || act.indexOf("modal_") === 0) {
        aksiyonKabuk(c, p, act, st);
        return;
    }

    if (act.indexOf("mail_") === 0) { aksiyonMail(c, p, act, st); return; }
    if (act.indexOf("file_") === 0) { aksiyonFile(c, p, act, st); return; }
    if (act.indexOf("paint_") === 0) { aksiyonPaint(c, p, act, st, mx, my, btn); return; }
    if (act.indexOf("galeri_") === 0) { aksiyonGaleri(c, p, act, st); return; }
    if (act.indexOf("news_") === 0) { aksiyonHaber(c, p, act, st); return; }
    if (act.indexOf("ayar_") === 0 || act === "veri_reset") { aksiyonAyar(c, p, act, st); return; }
}
```
