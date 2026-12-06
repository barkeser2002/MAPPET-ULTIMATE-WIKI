# test.js — aksiyonHaber() (satır 3734)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HABER AKSIYONLARI
// =====================================================================
function aksiyonHaber(c, p, act, st) {
    if (act === "news_readall") {
        haberTumunuOkundu(p);
        toast(p, "Tum haberler okundu.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_cat:") === 0) {
        var kat = act.substring(9);
        if (kat !== "Tumu" && kat !== "Sehir" && kat !== "Guvenlik" && kat !== "Ekonomi" && kat !== "Etkinlik" && kat !== "Sistem") kat = "Tumu";
        ss(p, "pc_news_kat", kat);
        ss(p, "pc_news_sayfa", 0);
        ss(p, "pc_news_sec", "");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_open:") === 0) {
        var id = act.substring(10);
        ss(p, "pc_news_sec", id);
        haberOkundu(p, id);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_pg:") === 0) {
        var yon = act.substring(8);
        var arr = haberleriAl();
        var n = 0;
        for (var i = 0; i < arr.length; i++) {
            if (st.newsKat === "Tumu" || arr[i].kategori === st.newsKat) n++;
        }
        var max = Math.max(0, Math.ceil(n / 5) - 1);
        var sy = st.newsSayfa + (yon === "+" ? 1 : -1);
        ss(p, "pc_news_sayfa", clamp(sy, 0, max));
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_git:") === 0) {
        var id2 = act.substring(9);
        setApp(p, "news");
        ss(p, "pc_news_kat", "Tumu");
        ss(p, "pc_news_sec", id2);
        ss(p, "pc_news_sayfa", 0);
        haberOkundu(p, id2);
        yenidenAc(c, p);
        return;
    }
}
```
