# Ortak kalıplar

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ortak-kaliplar.md)

## Jetonlu döngü

Her başlangıçta rastgele bir jeton üretilir. Döngü her turda jetonuna bakar; menü kapandıysa ya da oyun yeniden başladıysa durur. Böylece iki döngü üst üste binmez.

```javascript
function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !s || s.jeton !== jeton) return;

    // ... durumu ilerlet ve çiz

    ctx.sendToPlayer();                          // handler dışındaki değişiklik kendiliğinden gitmez
    c.scheduleScript(4, function (x) { dongu(x, ad, jeton); });
}
```

- Oyuncuyu her turda adıyla yeniden bul; eski nesneyi saklama.
- Menüde `paused(false)` kullan, yoksa tek oyunculuda döngü durur.
- Döngü içinden yazılan süre bir tick uzar: [döngü süresi](../guc-efekt/dongu-suresi.md).

## Türkçe harfleri sadeleştir

Arama ve cevap karşılaştırmada “KIZILTAŞ” ile “kiziltas” aynı sayılsın istersen:

```javascript
function sade(t)
{
    return String(t).trim().replace(/İ|I/g, "i").toLowerCase()
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c");
}
```
