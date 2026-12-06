# test.js — aksiyonAyar() (satır 3789)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  AYAR AKSIYONLARI
// =====================================================================
function aksiyonAyar(c, p, act, st) {
    if (act.indexOf("ayar_tab:") === 0) {
        var tab = act.substring(9);
        if (tab !== "Genel" && tab !== "Gorunum" && tab !== "Hesap" && tab !== "Veriler" && tab !== "Hakkinda") tab = "Genel";
        ss(p, "pc_ayar_tab", tab);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("ayar_tema:") === 0) {
        var ti = parseInt(act.substring(10), 10);
        var a = ayarlarAl(p);
        a.tema = clamp(ti, 0, TEMALAR.length - 1);
        ayarYaz(p, a);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("ayar_duvar:") === 0) {
        var di = parseInt(act.substring(11), 10);
        var a2 = ayarlarAl(p);
        a2.duvar = clamp(di, 0, DUVARLAR.length - 1);
        ayarYaz(p, a2);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("ayar_toggle:") === 0) {
        var k = act.substring(12);
        var a3 = ayarlarAl(p);
        if (k === "bildirim") a3.bildirim = !a3.bildirim;
        else if (k === "saat24") a3.saat24 = !a3.saat24;
        else if (k === "ticker") a3.ticker = !a3.ticker;
        ayarYaz(p, a3);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "veri_reset") {
        modalAc(p, "veri_reset", "", "");
        yenidenAc(c, p);
        return;
    }
}
```
