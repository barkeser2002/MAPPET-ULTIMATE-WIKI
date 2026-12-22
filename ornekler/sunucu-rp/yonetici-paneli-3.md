# Örnek: Yönetici paneli

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](yonetici-paneli-2.md) · [sonraki](yonetici-paneli-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;
    if (!yetkili(p)) { p.closeUI(); return; }                    // ekran açıkken yetkisi alınmış olabilir

    var son = String(ctx.getLast() || ""), adlar = mappet.get("panel.liste." + p.getUniqueId());

    if (son.indexOf("is_") !== 0 || !adlar) return;

    // Seçim yokken de index 0 gelir: metin boşsa listenin ilk oyuncusuna işlem yapma
    var secili = String(ctx.getData().getString("oyuncular")), ad = secili ? adlar[ctx.getData().getInt("oyuncular.index")] : null;
    var h = ad ? c.getServer().getPlayer(ad) : null;

    if (!h) { ctx.get("bilgi").label("§cOyuncu seçilmedi ya da çıktı."); return; }

    var not = uygula(c, p, h, son.slice(3), String(ctx.getData().getString("tutar")));

    if (ctx.isClosed()) return;

    ctx.get("bilgi").label(not);
}
```
