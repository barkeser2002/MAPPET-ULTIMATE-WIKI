# Rehber: Event'i scriptle oluştur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](event-olusturma-2.md) · [sonraki](event-olusturma-4.md)

- `cancel()` bulunduğu kolun son adımıdır. Ardına adım yazarsan hata alırsın.
- `timer` adımından sonra gelen `cancel()` işe yaramaz: bekleme bitene kadar olay geçmiştir.
- Olayın iptal edilebilir olması gerekir. Hangileri olduğu [tetikleyiciler kopya kâğıdında](../../kopya-kagidi/tetikleyiciler.md) yazar.
- Event içinden çağrılan script `c.cancel()` derse yalnız event durur, olay iptal olmaz. Olayı durdurmak için `.cancel()` adımını kullan ya da scripti tetiğe doğrudan `addScript` ile bağla.

## Scripte ve başka event'e veri geçirme

`script(ad, fonksiyon, veri)` bir script çalıştırır. Fonksiyon yazılmazsa `main` çalışır. Veri, scriptte `c.getValue("ad")` ile okunur. Aşağıdaki dosyanın adı `oduller` olmalıdır:

```javascript
function main(c)
{
    c.getServer().getEvents().set("gunluk_odul", mappet.createEventBuilder()
        .timer(40)
        .script("oduller", "ver", {altin: 10, sebep: "günlük giriş"}));
}

function ver(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.getStates().add("altin", c.getValue("altin"));
    p.send("§e+" + c.getValue("altin") + " altın: " + c.getValue("sebep"));
}
```

- Veri yalnız sayı, metin ya da doğru/yanlış olabilir. Doğru/yanlış 1 ve 0 olarak gelir.
- Nesne geçirmek için `JSON.stringify(nesne)` ver, scriptte `JSON.parse(...)` ile aç.
- Script önceden var olmalıdır. Yoksa `There is no script "x"` hatası gelir ve event kaydedilmez.
- `event(ad, veri)` başka bir event'i çalıştırır; o event'in önceden var olması gerekmez, yanlış adda da uyarı gelmez.
