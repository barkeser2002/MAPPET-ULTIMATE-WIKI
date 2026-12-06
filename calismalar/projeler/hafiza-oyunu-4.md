# Proje P1: Hafıza oyunu

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](hafiza-oyunu-3.md) · [sonraki](hafiza-oyunu-5.md)

## Adım 3: tıklama

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var ad = String(p.getName()), s = yukle(ad), son = String(ctx.getLast());

    if (!s) return;

    if (son === "yeni") { s = yeniOyun(s.jeton); kaydet(ad, s); ac(c, p, s); return; }
    if (son.charAt(0) !== "k") return;

    var i = parseInt(son.substring(1), 10);

    if (isNaN(i) || i < 0 || i > 15) return;
    if (s.es[i] === 1 || s.acik.length >= 2 || s.acik.indexOf(i) >= 0) return;   // geçersiz tık

    s.acik.push(i);
    ctx.get(son).label(yuz(s, i));

    if (s.acik.length === 2) degerlendir(c, p, ctx, s);

    kaydet(ad, s);
}
```

Geçersiz tıkın üç hali var: bulunmuş kart, zaten açık kart, ve iki kart açıkken üçüncüsü. Üçü de sessizce yok sayılır.
