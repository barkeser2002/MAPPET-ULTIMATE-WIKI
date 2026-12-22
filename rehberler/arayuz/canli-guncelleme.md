# Rehber: Açık menüyü canlı güncelleme

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](canli-guncelleme-2.md)

Menüyü kapatıp yeniden açmadan içeriği değiştirebilirsin. `ctx.get("kimlik")` açık menüdeki bileşeni verir; üzerinde çağırdığın yöntemler değişiklik olarak işaretlenir.

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var son = String(ctx.getLast() || "");

    if (son.indexOf("s") === 0)
    {
        ctx.get("secili").label("Seçili: slot " + son.substring(1));

        var g = ctx.get("vurgu");      // graphics katmanı

        g.removeAll();
        g.rect(10, 10, 18, 18, 0xaaffdd00);
    }
    else if (son === "cal")
    {
        ctx.get("i3").visible(false);
        ctx.get("cal").enabled(false);
    }
}
```

Kural (Mappet kaynağında `UIContext`): `handler` bittikten sonra değişiklikler oyuncuya otomatik gönderilir. Handler dışında, yani zamanlanmış bir fonksiyonda değişiklik yaptıysan kendin göndermelisin:

```javascript
function saniyelik(c)
{
    var p = c.getSubject();
    var ctx = p ? p.getUIContext() : null;

    if (!ctx || ctx.isClosed()) return;    // menü kapandıysa döngüyü bitir

    ctx.get("sayac").label("Kalan: " + kalanSaniye(p));
    ctx.sendToPlayer();

    c.scheduleScript("saniyelik", 19);     // içeriden 19 = 20 tick'te bir
}
```

Dikkat edilecekler:

- `ctx.get` yalnızca `id` verilmiş bileşeni bulur. Bulamazsa `null` döner; `2048.js` içindeki `clearFx` bunu kontrol eder.
- Çizim katmanını güncellerken önce `removeAll()` çağır, yoksa yeni şekiller eskilerin üstüne birikir.
- Her tick bütün ekranı yeniden gönderme. `Tetris.js` yalnızca değişen katmanı yeniler ve hiçbir şey değişmediyse `sendToPlayer` çağırmaz.
