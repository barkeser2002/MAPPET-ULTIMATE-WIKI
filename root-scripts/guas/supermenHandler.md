# guas.js — supermenHandler() (satır 589)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](supermenHandler-2.md)

```javascript
function supermenHandler(c) {
    var p = c.getSubject();
    if (!p || !sahipMi(p)) return;

    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;

    var last = uc.getLast();
    if (!last) return;

    if (last === "kapat") {
        p.closeUI();
        return;
    }

    if (last.indexOf("guc_") !== 0) return;

    var i = parseInt(last.substring(4), 10);
    if (isNaN(i) || i < 0 || i >= GUCLER.length) return;

    var secilen = GUCLER[i];
    var uygulama = GUC_UYGULAMA[i];

    p.closeUI();

    // Ani (tek kerelik) gucler: durum degismez, her tiklamada tetiklenir.
    if (uygulama && uygulama.ani) {
        if (uygulama.basla) uygulama.basla(p);

        c.scheduleScript(1, function(ctx) {
            var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
            if (!pl) return;

            baslik(pl, "§b§l" + secilen.ad, "§7Guc tetiklendi");
            pl.send("§b[Supermen] §7Kullanilan guc: §f" + secilen.ad);
        });
        return;
    }

    // Ayni guce tekrar basildiysa kapat (toggle off)
    if (GUC_DURUM.guc === i) {
        if (uygulama && uygulama.dur) uygulama.dur(p);
        GUC_DURUM.guc = -1;

        c.scheduleScript(1, function(ctx) {
            var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
            if (!pl) return;

            baslik(pl, "§7" + secilen.ad, "§7Guc kapatildi");
            pl.send("§7[Supermen] §f" + secilen.ad + " §7kapatildi.");
        });
        return;
    }

    // Baska bir guc aktifse once onu temizle
    if (GUC_DURUM.guc !== -1) {
        var eski = GUC_UYGULAMA[GUC_DURUM.guc];
        if (eski && eski.dur) eski.dur(p);
    }

    GUC_DURUM.guc = i;
```
