# INBT.combine

[← INBT](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void combine(INBT nbt)
```

Verilen NBT'yi bunun üstüne ekler. Bileşikte aynı anahtarlar yenisiyle değişir, iç bileşikler ise aynı kuralla birleşir.

Listede öğeler sona eklenir; türler aynı olmalıdır, bu yüzden yeni oluşturulmuş **boş listeye** `combine` bir şey eklemez.

## Örnek

```javascript
function main(c)
{
    var ayar = mappet.createCompound("{hiz:1,renk:2}");

    ayar.combine(mappet.createCompound("{hiz:5}"));
    print(ayar.stringify()); // hiz 5, renk 2
}
```
