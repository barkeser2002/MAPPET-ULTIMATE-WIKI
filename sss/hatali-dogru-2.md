# SSS: Hatalı satır, doğru satır

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](hatali-dogru.md) · [sonraki](hatali-dogru-3.md)

## Hatalı ad: çalışırken duruyor

| Yazılan | Mesajda geçen | Doğrusu |
| --- | --- | --- |
| `Mappet.createItem("minecraft:stone")` | `"Mappet" is not defined` | `mappet.createItem(...)`, küçük harfle |
| `p.getname()` | `is not a function` | `p.getName()` |
| `console.log(can)` | `"console" is not defined` | `p.send("can: " + can)` |
| `elseif (can < 5)` | `"elseif" is not defined` ya da `Expected ; but found {` | `else if (can < 5)` |
| `liste.filter(...)` (Java listesi) | `is not a function` | `Java.from(liste).filter(...)` |
| `oduller[9].ad` (dokuzuncu yok) | `Cannot read property "ad" from undefined` | Önce sına: `if (oduller[9]) ...` |
| `c.getObject().send("Selam")` (karşı taraf yok) | `null has no such function "send"` | `var o = c.getObject(); if (o) o.send("Selam");` |

## Hatalı argüman: sayı, sıra ya da tür yanlış

| Yazılan | Mesajda geçen | Doğrusu |
| --- | --- | --- |
| `p.setMotion(0, 1)` | `do not match any of its method signatures` | `p.setMotion(0, 1, 0)`: üç sayı ister |
| `dunya.setBlock(x, y, z, "minecraft:stone")` | `ClassCastException` ya da `do not match ...` | `dunya.setBlock(mappet.createBlockState("minecraft:stone", 0), x, y, z)` |
| `p.giveItem("minecraft:diamond")` | `ClassCastException` ya da `do not match ...` | `p.giveItem(mappet.createItem("minecraft:diamond"))` |
| `JSON.parse(st.getString("kayit"))` (kayıt hiç yazılmamış) | `Invalid JSON` | Önce `st.has("kayit")` ile sor, [H10](../calismalar/hata-avi/bos-json.md) |

1.3.38'den eski sürümlerde `ClassCastException` gibi Java hataları komutta "has no main function" cümlesinin arkasında görünür; script adın doğru olsa bile. Nedeni: [hata mesajları](hata-mesajlari-2.md).
