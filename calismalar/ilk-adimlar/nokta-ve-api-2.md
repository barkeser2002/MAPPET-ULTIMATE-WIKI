# İlk adım A5: Nokta ne demek: nesneler ve API sayfası okuma

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](nokta-ve-api.md) · [sonraki](nokta-ve-api-3.md)

## Hangi nesne neyi bilir

| Nesne | Nasıl alınır | Neyi bilir |
| --- | --- | --- |
| Olay | `c` | Kim, nerede, hangi değerlerle. [IScriptEvent](../../api/IScriptEvent/index.md) |
| Oyuncu | `c.getSubject()` | Ad, can, eşya, menü, mesaj. [IScriptPlayer](../../api/IScriptPlayer/index.md) ve [IScriptEntity](../../api/IScriptEntity/index.md) |
| Dünya | `c.getWorld()` | Blok, ses, parçacık, hava, varlıklar. [IScriptWorld](../../api/IScriptWorld/index.md) |
| Sunucu | `c.getServer()` | Bütün oyuncular, ortak kayıt. [IScriptServer](../../api/IScriptServer/index.md) |
| Fabrika | `mappet` (hazır durur) | Eşya, blok türü, iksir, menü üretir. [IScriptFactory](../../api/IScriptFactory/index.md) |

## API sayfası nasıl okunur

API sayfalarında her yöntem bir **imza** ile yazılır:

```
void setPosition(double x, double y, double z)
```

| Parça | Anlamı |
| --- | --- |
| `void` | Cevap vermez, yalnızca yapar. |
| `setPosition` | Adı. Aynen, büyük küçük harfiyle yazılır. |
| `double x, double y, double z` | Üç bilgi ister, bu sırayla. |

Cevap ve bilgi türleri:

| İmzada | Sende |
| --- | --- |
| `int` | Tam sayı: `3` |
| `double`, `float` | Ondalıklı sayı: `3.5` |
| `String` | Tırnaklı yazı: `"minecraft:stone"` |
| `boolean` | `true` ya da `false` |
| `List<...>` | Sıralı liste; [A8](tekrar-ve-diziler.md)'de |
| `IScriptItemStack` gibi bir ad | Başka bir nesne; onun da kendi sayfası var |

Yani `boolean isSneaking()` satırını görünce `if (p.isSneaking())` yazabileceğini anlarsın. Türleri (`double`, `String`) kendi koduna yazmazsın; onlar yalnızca açıklamadır.
