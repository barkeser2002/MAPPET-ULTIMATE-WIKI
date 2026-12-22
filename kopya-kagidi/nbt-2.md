# Kopya kâğıdı: NBT

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](nbt.md) · [sonraki](nbt-3.md)

## Compound çağrıları

| Çağrı | Not |
| --- | --- |
| `n.has("a")`, `n.remove("a")` | Var mı, sil. |
| `n.keys()`, `n.size()`, `n.isEmpty()` | Adlar (Java `Set`), sayısı, boş mu. |
| `n.getCompound("display")` | Yoksa boş bir kayıt gelir, ama o kayıt `n`'ye **bağlı değildir**. |
| `n.setCompound("display", d)`, `n.setList("l", liste)` | İç kaydı bağlar. |
| `n.addCompound("display")` | Boş iç kayıt ekler; varsa üstüne yazar. |
| `n.setNBT("ench", "[{id:16s,lvl:5s}]")` | Alanı metinden yazar; metin bozuksa `false` döner. |
| `n.get("a")` | Türü bilinmeyen alanı kendi türünde verir, yoksa `null`. |
| `n.combine(baska)` | Ötekinin alanlarını üstüne ekler. |
| `n.copy()`, `n.isSame(baska)` | Bağımsız kopya, eşit mi. |
| `n.stringify()` | Metne çevirir; `createCompound` ile geri okunur. |

Olmayan alan hata vermez: sayı 0, yazı boş, boolean `false` gelir. Sayı türleri birbirinin yerine okunur (`1b` alanı `getInt` ile 1), ama sayı `getString` ile okunursa boş gelir.

## Liste çağrıları

`l.size()`, `l.has(i)`, `l.remove(i)`; okumak için `l.getString(i)`, `l.getInt(i)`, `l.getCompound(i)`; eklemek için `l.addString("x")`, `l.addInt(5)`, `l.addCompound(n)`. Listede tür tam tutmalıdır: `16s` elemanı `getInt` ile okunursa 0 gelir, `getShort` gerekir.

```javascript
// Eşyaya büyü ekler: buyule(esya, 16, 5) Keskinlik V
function buyule(esya, id, seviye)
{
    var tag = esya.getData();
    var liste = tag.getList("ench");

    liste.addCompound(mappet.createCompound("{id:" + id + "s,lvl:" + seviye + "s}"));
    tag.setList("ench", liste);
    esya.setData(tag);                       // etiketi olmayan eşyada şart
}
```
