# Rehber: Event'i scriptle oluştur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](event-olusturma.md) · [sonraki](event-olusturma-3.md)

## Koşul: iki kol

`condition` ikinci ve üçüncü değer olarak iki kurucu alır: doğruysa çalışacak kol ve değilse çalışacak kol. Üçüncüsü isteğe bağlıdır.

```javascript
var kapi = mappet.createEventBuilder()
    .condition("state(\"seviye\", subject) >= 5",
        mappet.createEventBuilder().command("/tell @s Geçebilirsin"),
        mappet.createEventBuilder().command("/tell @s Seviyen yetmiyor"))
    .timer(20)
    .command("/tell @s Bu satır iki durumda da çalışır");

c.getServer().getEvents().set("kapi", kapi);
```

- Kollar bitince ikisi de sıradaki adımla devam eder; `cancel()` ile biten kol orada durur.
- Her kol için yeni bir `mappet.createEventBuilder()` yaz. Dıştaki kurucuyu kol olarak veremezsin.
- Yalnız "değilse" koluna ihtiyacın varsa ikinci değere `null` ver.
- Bir kolun içinde yeniden `condition` kullanabilirsin.
- Kolun içindeki bir adım event'i durdurursa (başarısız komut, tek değerli koşul) ortak adımlar da çalışmaz.

## Olayı iptal etme

`cancel()` event'i başlatan olayı iptal eder: blok kırılmaz, sohbet mesajı görünmez. Seviyesi 5'ten düşük olan blok kıramasın:

```javascript
function main(c)
{
    var server = c.getServer();

    server.getEvents().set("kirma", mappet.createEventBuilder()
        .condition("state(\"seviye\", subject) < 5",
            mappet.createEventBuilder()
                .command("/tell @s Seviye 5 olmadan kıramazsın")
                .cancel()));

    server.getSettings().getTrigger("block_break").addEvent({key: "kirma", event: "kirma"});
}
```
