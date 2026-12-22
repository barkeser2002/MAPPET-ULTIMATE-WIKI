# Örnek: Rapor sistemi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](rapor-sistemi-3.md) · [sonraki](rapor-sistemi-5.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;
    if (!yetkili(p)) { p.closeUI(); return; }                    // ekran açıkken yetkisi alınmış olabilir

    // Seçim yokken de index 0 gelir: metin boşsa ilk raporu seçilmiş sanma
    if (!String(ctx.getData().getString("liste"))) { ctx.get("ayrinti").label("§eÖnce listeden bir rapor seç."); return; }

    // Liste ekran açıkken değişmiş olabilir: sıraya değil rapor numarasına bak
    var son = String(ctx.getLast() || ""), no = (mappet.get("rapor.sira." + p.getUniqueId()) || [])[ctx.getData().getInt("liste.index")];
    var l = oku(c), r = l.filter(function (q) { return q.no === no; })[0];

    if (!r) { menuAc(c, p, "§7Bu rapor artık yok."); return; }

    if (son === "liste")
    {
        var dk = Math.round((Date.now() - r.no) / 60000);

        ctx.get("ayrinti").label("§e" + r.kim + "§r\n§7Bildiren: §f" + r.eden + "\n§7" + dk + " dakika önce\n\n§f" + r.sebep);
    }
    else if (son === "git")
    {
        // setDimension yalnız -1, 0 ve 1 kabul eder
        if (p.getDimension() !== r.boyut && Math.abs(r.boyut) > 1) { ctx.get("ayrinti").label("§cOlay özel bir boyutta, ışınlanılamıyor."); return; }
        if (p.getDimension() !== r.boyut) p.setDimension(r.boyut);

        p.closeUI();
        p.dismount();
        p.setPosition(r.x, r.y, r.z);
        p.setFallDistance(0);
    }
    else if (son === "kapat")
    {
        yaz(c, l.filter(function (q) { return q.no !== no; }));
        mappet.getLogger().info("rapor: " + p.getName() + " kapatti: " + r.kim + " / " + r.sebep);
        menuAc(c, p, "§aRapor kapatıldı.");
    }
}
```
