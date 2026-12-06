# test.js — setApp() (satır 2274)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function setApp(p, app) {
    if (!appGecerli(app)) app = "desktop";
    ss(p, "pc_app", app);
    ss(p, "pc_start", 0);
    ss(p, "pc_bildirim", 0);
    ss(p, "pc_ctx", 0);
    ss(p, "pc_modal", "");
    ss(p, "pc_modal_id", "");
    ss(p, "pc_modal_ad", "");
    ss(p, "pc_paint_bas", "");
    if (app === "files") {
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_sayfa", 0);
        ss(p, "pc_file_taslak", "");
        ss(p, "pc_file_taslak_id", "");
    }
    if (app === "news") ss(p, "pc_news_sayfa", 0);
    if (app === "gallery") ss(p, "pc_galeri_sayfa", 0);
}
```
