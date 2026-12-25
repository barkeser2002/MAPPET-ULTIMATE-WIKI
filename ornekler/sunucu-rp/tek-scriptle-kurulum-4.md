# Örnek: Tek scriptle sunucu kurulumu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](tek-scriptle-kurulum-3.md) · [sonraki](tek-scriptle-kurulum-5.md)

## Nasıl çalışır

- `set` içeriği oluşturur ya da değiştirir; aynıysa dosyaya dokunmaz. `createFolder` klasör varsa bir şey yapmaz. Bu yüzden script her açılışta çalışabilir.
- Her tetik adımının bir `key` adı vardır. Aynı `key` ile gelen adım eskisinin yerine geçer, ikinci bir adım eklenmez.
- `server_load` içinde oyuncu yoktur. `main` yalnız `c.getServer()` kullanır; oyuncuya dokunan işler `odul`, `sohbet` ve `market` fonksiyonlarındadır.
- Event önce kaydedilir, sonra tetiğe bağlanır. Sıra ters olursa `There is no event "x"` hatası gelir.
- Koşul, oyuncunun `seviye` state'ine bakar. İki koldan yalnız biri çalışır.
- `mappet.createUI("kurulum", "market")` menüyü yöneten fonksiyonu da saklar. `sohbet` fonksiyonu menüyü yalnız adıyla açar.
- `c.cancel()` sohbet mesajını gizler, böylece `!market` başkalarına görünmez.
- Ölüm sayacı script çağırmaz; tetik, oyuncunun `olum` state'ini doğrudan 1 artırır.

Kaldırmak için: tetiklerdeki adımları panelden sil ya da her tetikte `remove("hosgeldin")`, `remove("sohbet")`, `remove("olum")` çağır. **Sunucu: yüklendi** tetiğindeki adımı da kaldır, yoksa bir sonraki açılışta hepsi geri gelir.

## Geliştirme fikirleri

- `odul` içinde ödülü gerçekten ver: `c.getSubject().giveItem(mappet.createItem("minecraft:gold_ingot", 10))`.
- Market menüsüne birkaç düğme daha ekle ve fiyatı oyuncunun state'inden düş.
- İçerikleri ayrı bir klasöre koy (`kurulum/market`), böylece panelde hangilerini scriptin kurduğu görünür.
