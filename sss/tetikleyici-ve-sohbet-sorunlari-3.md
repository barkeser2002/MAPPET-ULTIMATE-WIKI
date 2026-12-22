# SSS: Tetikleyici ve sohbet sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/5 · [önceki](tetikleyici-ve-sohbet-sorunlari-2.md) · [sonraki](tetikleyici-ve-sohbet-sorunlari-4.md)

## Başka nedenlerle iki kez çalışıyor

- Aynı script hem eşyaya hem sunucu tetikleyicisine bağlıdır. Eşyayla sağ tıkta ikisi de çalışır.
- Aynı tetikleyicide iki script bloğu vardır. Birini silmeyi unutmuşsundur.
- `entity_attacked` ile `entity_damaged` ikisi de doluysa bir vuruşta ikisi de gelir: ilki vuruş denendiğinde, ikincisi hasar uygulanırken. Çoğu iş için ikincisi yeterlidir.
- Script bir döngü başlatıyordur ve döngü ikiye katlanmıştır ([hata avı H5](../calismalar/hata-avi/cift-dongu.md)).

## Mesaj ya da değer boş geliyor

- Scripti elle çalıştırıyorsundur. `message`, `block`, `damage` gibi değerleri yalnızca tetikleyici doldurur. Denerken sen ver: `/mp script exec @s ad main {message:"!can"}`.
- Değer adı yanlıştır: `c.getValue("mesaj")` değil `c.getValue("message")`. Gelenlerin hepsini görmek için `c.send(String(c.getValues()));`.
- Değer yoksa `null` gelir ve `String(null)` sonucu `"null"` yazısıdır. Boş yazıya çevir: `String(c.getValue("message") || "")`.

## Sohbet komutum başkalarına görünüyor

`c.cancel()` çağrılmamıştır ya da çağrıya gelmeden script hata vermiştir. Komutun sana ait olduğunu anladığın satırdan hemen sonra çağır. Tersine, **hiçbir** mesaj görünmüyorsa `cancel` koşuldan önce çalışıyordur ([hata avı H16](../calismalar/hata-avi/yutulan-sohbet.md)).
