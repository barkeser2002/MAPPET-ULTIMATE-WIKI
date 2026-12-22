# Örnek: Kelepçe

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](kelepce-3.md) · [sonraki](kelepce-5.md)

## Kod (devam)

```javascript
// Beş tetikleyici aynı fonksiyonu çağırır. "damage" değeri yalnız entity_damaged'da vardır:
// orada özne vurulan, object vurandır (düşme ve ateşte null); ötekilerde işi yapan öznedir
function engelle(c)
{
    var kim = c.getValue("damage") !== null ? c.getObject() : c.getSubject();

    if (!kim || !kim.isPlayer() || !String(kim.getStates().getString("rp_kelepce"))) return;

    c.cancel();
    kim.sendActionBar("§cEllerin kelepçeli.");
}
```

## Ayarlar

- `MENZIL`: kelepçe takılabilecek uzaklık.
- `IP`: kelepçelinin polisten uzaklaşabileceği en büyük mesafe.
- `YAVASLIK`: yavaşlık iksirinin gücü. 0 en hafifidir.

## Nasıl çalışır

- `engelle` beş tetikleyicide de aynı fonksiyondur. Blok ve eşya olaylarında işi yapan `getSubject()` ile gelir; `entity_damaged` olayında ise özne vurulan kişidir, vuran `getObject()` ile gelir. `damage` değeri yalnız hasar olayında bulunduğu için ayrım ondan yapılır.
- `rp_kelepce` state'inde polisin kimliği (UUID) durur. Kelepçeli oyundan çıkıp girerse hâlâ kelepçelidir. Polis çıkar ya da ölürse kelepçe kendiliğinden çözülür, kimse sahipsiz kelepçede kalmaz.
- Yavaşlık her yarım saniyede yenilenir. Süt içmek etkiyi yalnız bir anlığına siler.
- `setDimension` yalnız -1, 0 ve 1 numaralı boyutlara taşır. Polis özel bir boyuta geçerse script oyuncuyu taşıyamaz, kelepçeyi çözer.

## Geliştirme fikirleri

- Kelepçeyi eşyaya bağla: `!kelepce` yalnız elinde belirli adlı bir eşya varken çalışsın.
- Kelepçeliyken çıkana, girişte kısa bir [hapis cezası](hapis-cezasi.md) ver.
- `!ara` komutuyla kelepçelinin üstündeki eşyaları polise listele.
