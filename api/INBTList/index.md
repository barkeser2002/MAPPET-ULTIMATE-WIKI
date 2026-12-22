# INBTList

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](index-2.md)

NBT listesi: sırayla numaralanan öğeler (`[1,2,3]`). Bütün öğeler **aynı türde** olmalıdır; ilk eklenen öğe türü belirler.

- Nasıl alınır: `mappet.createList(...)`, `bilesik.getList("anahtar")`
- Üst sınıf: [INBT](../INBT/index.md); oradaki yöntemler burada da çağrılır
- Özgün İngilizce Javadoc: [ai/api/INBTList.txt](../../ai/api/INBTList.txt)

Yöntem grupları: [Liste](index.md) · [Sayı, metin ve doğru/yanlış](index-2.md) · [İç içe veri](index-3.md)

## Liste

- [`has`](has.md): Bu sırada öğe var mı, söyler
- [`remove`](remove.md): Verilen sıradaki öğeyi siler; sonrakiler bir öne kayar
- [`toArray`](toArray.md): Listeyi Java dizisine çevirir
- [`getNBTTagList`](getNBTTagList.md): Ham Minecraft NBT listesini döndürür
