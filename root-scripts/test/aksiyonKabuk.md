# test.js — aksiyonKabuk() (satır 3837)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](aksiyonKabuk-2.md)

```javascript
// =====================================================================
//  KABUK / OVERLAY AKSIYONLARI
// =====================================================================
function aksiyonKabuk(c, p, act, st) {
    if (act === "overlay_close") {
        overlayKapat(p);
        yenidenAc(c, p);
        return;
    }

    if (act === "kapat") {
        try { p.closeUI(); } catch (e) {}
        return;
    }

    if (act === "masaustu") {
        setApp(p, "desktop");
        yenidenAc(c, p);
        return;
    }

    if (act === "about") {
        setApp(p, "about");
        yenidenAc(c, p);
        return;
    }

    if (act === "start") {
        var acik = !st.start;
        overlayKapat(p);
        if (acik) ss(p, "pc_start", 1);
        yenidenAc(c, p);
        return;
    }

    if (act === "bildirim") {
        var acik2 = !st.bildirim;
        overlayKapat(p);
        if (acik2) ss(p, "pc_bildirim", 1);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("app:") === 0) {
        var app = act.substring(4);
        if (!appGecerli(app)) app = "desktop";

        if (app === st.app && !st.overlay) {
            setApp(p, "desktop");
        } else {
            setApp(p, app);
            if (app === "mail") {
                ss(p, "pc_mail_tab", "gelen");
                ss(p, "pc_mail_sec", "");
                ss(p, "pc_mail_sayfa", 0);
            } else if (app === "news") {
                ss(p, "pc_news_sec", "");
                ss(p, "pc_news_sayfa", 0);
            } else if (app === "gallery") {
                ss(p, "pc_galeri_sec", "");
                ss(p, "pc_galeri_sayfa", 0);
            }
        }
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("ctx_") === 0) {
```
