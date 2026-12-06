# Rehber: Vuruş tetikleyicisi: AttackEntity

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](vurus-2.md)

`AttackEntity` eşyayı ana elinde tutan oyuncu bir canlıya hasar verdiğinde çalışır. Arşivde 2.653 eşyada dolu ve en çok tek bir olay bloğuyla (1.181 eşya) ya da tek komutla (465) kullanılmış.

Bu tetikleyicide roller diğerlerinin tersidir:

- `c.getSubject()`: **vurulan** varlık. Oyuncu, NPC ya da herhangi bir mob olabilir.
- `c.getObject()`: **vuran** oyuncu, yani eşyanın sahibi.
- `c.getValue("damage")`: vuruşun hasarı.

Sonuçları:

- Komut bloğunda `@s` vurulandır. `effect @s minecraft:slowness 5 2` vurduğun kişiyi yavaşlatır; kendine etki vermek için `@p` yerine `${object_name}` yaz, çünkü kalabalıkta `@p` başkası çıkabilir.
- Morph bloğunda hedef "subject" seçiliyse vurulan dönüşür.
- Script bloğunda `c.getSubject().send(...)` vurulana yazar; vurulan bir mob ise hata verir.

```javascript
function main(c)
{
    var kurban = c.getSubject();
    var vuran = c.getObject();

    if (!vuran || !vuran.isPlayer()) return;
    if (!kurban || !kurban.isLivingBase()) return;

    var hasar = Number(c.getValue("damage")) || 0;

    vuran.sendActionBar("§c" + kurban.getName() + " §7-" + hasar.toFixed(1));
}
```

Tetikleyici hasar uygulanmadan önce çalışır. `c.cancel()` vuruşun hasarını siler; böylece eşya "hasar vermeyen ama etki bırakan" bir araca dönüşür.

## Vuruş sayarak açılan yetenek

Sunucu kuralı sersemletme türü yeteneklerin ilk vuruşta değil, birkaç vuruştan sonra kullanılmasını ister. Bunu eşyanın kendisi uygulayabilir: vuruşları hedef başına say, eşik dolunca etkiyi ver.
