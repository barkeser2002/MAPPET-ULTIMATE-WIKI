# Kopya kâğıdı: NBT

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](nbt-2.md) · [sonraki](nbt-4.md)

`esya.getData()` etiketi olmayan eşyada boş ve bağsız bir kayıt verir. Bu yüzden kalıp hep aynıdır: al, değiştir, `setData` ile geri yaz.

## JSON ile arası

| Yön | Yol |
| --- | --- |
| JavaScript nesnesinden NBT'ye | `mappet.createCompoundFromJS(nesne)` |
| NBT'den saklanacak metne | `n.stringify()`; geri okuması `mappet.createCompound(metin)` |
| NBT'den JavaScript nesnesine | `JSON.parse(n.dumpJSON())`, `try` içinde |

`dumpJSON` metin üzerinde bul ve değiştir yapar. Yazı alanlarında `a:` ya da `5b` gibi parçalar varsa onları da değiştirir ve sonuç bozulabilir. Yalnızca basit kayıtta kullan, gerisini `get...` ile tek tek oku. NBT metni JSON değildir: `JSON.parse(n.stringify())` çoğu zaman hata verir.

## Eşyada sık kullanılan etiketler (1.12.2)

`esya.getData()` içinde ya da `/give` metninin sonunda:

| Etiket | Örnek |
| --- | --- |
| Ad ve açıklama | `{display:{Name:"§6Ad",Lore:["§7satır"]}}` |
| Büyü | `{ench:[{id:16s,lvl:5s}]}` |
| Kırılmazlık | `{Unbreakable:1b}` |
| Oyuncu kafası | `{SkullOwner:"OyuncuAdı"}`, eşya `minecraft:skull`, meta 3 |
| Gizleme | `{HideFlags:63}`: 1 büyü, 2 nitelik, 4 kırılmazlık; toplanır |
| Deri zırh rengi | `{display:{color:16711680}}` |
| Nitelik | `{AttributeModifiers:[{AttributeName:"generic.attackDamage",Name:"a",Amount:8,Operation:0,UUIDMost:1L,UUIDLeast:2L,Slot:"mainhand"}]}` |
| Kendi işaretin | `{benim_id:"buz_kilici"}` |

Büyü numaraları: 0 Koruma, 2 Tüy Düşüşü, 16 Keskinlik, 19 Savurma, 20 Ateş Darbesi, 21 Ganimet, 32 Verimlilik, 33 İpeksi Dokunuş, 34 Kırılmazlık, 35 Servet, 48 Güç, 51 Sonsuzluk, 70 Tamir.

## Varlıkta sık kullanılanlar

`e.getFullData()` al, değiştir, `e.setFullData(veri)` ile yaz; ya da `spawnEntity` çağrısının sonuna ver.
