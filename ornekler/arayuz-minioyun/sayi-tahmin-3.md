# Örnek: Sayı tahmin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](sayi-tahmin-2.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }
    if (son !== "dene") return;

    var s = oku(p), n = Number(String(ctx.getData().getString("tahmin")).trim());

    if (s.bitti) return;
    if (!(n >= 1 && n <= UST && n % 1 === 0)) { ctx.get("ipucu").label("§e1 ile " + UST + " arasında tam sayı yaz."); return; }

    s.hak--;

    if (n < s.sayi) s.alt = Math.max(s.alt, n + 1);
    if (n > s.sayi) s.ust = Math.min(s.ust, n - 1);

    var yazi = n + (n < s.sayi ? " küçük, daha büyük söyle. " : " büyük, daha küçük söyle. ") + "Kalan hak: " + s.hak;

    if (n === s.sayi) { yazi = "§aBildin! " + (HAK - s.hak) + ". denemede buldun."; s.alt = s.ust = n; s.bitti = true; }
    else if (s.hak === 0) { yazi = "§cHakkın bitti. Sayı " + s.sayi + " idi."; s.bitti = true; }

    ctx.get("ipucu").label(yazi);
    ctx.get("tahmin").label("");
    ctx.getData().setString("tahmin", "");   // sunucudaki kopya da boşalsın
    cubukCiz(ctx.get("cubuk"), s.alt, s.ust);
    p.playStaticSound("minecraft:block.note.pling", 0.5, n === s.sayi ? 2 : 0.8);
    yaz(p, s);
}
```

## Geliştirme fikirleri

- Kalan hakka göre ödül vermek.
- Sayıyı oyuncunun tutup bilgisayarın tahmin ettiği tersi.

## İlgili sayfalar

- [Rehber: ilk menü](../../rehberler/arayuz/ilk-menu.md)
- [Rehber: bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- [Rehber: çizim katmanları](../../rehberler/grafik/katmanlar.md)
