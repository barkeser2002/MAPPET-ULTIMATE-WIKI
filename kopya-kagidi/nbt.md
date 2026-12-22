# Kopya kâğıdı: NBT

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](nbt-2.md)

NBT, oyunun eşya, varlık ve blok verisini tuttuğu biçimdir. Anlatımı: [NBT okuma ve yazma](../rehberler/java/nbt-okuma-yazma.md). API: [INBTCompound](../api/INBTCompound/index.md), [INBTList](../api/INBTList/index.md).

## Türler

| Tür | Metinde | Oku ve yaz | Kullanıldığı yer |
| --- | --- | --- | --- |
| Bayt, boolean | `1b` | `getByte`, `getBoolean` | `Count`, `NoAI`, `Unbreakable` |
| Kısa | `16s` | `getShort` | Büyünün `id` ve `lvl` değeri |
| Tam sayı | `5` | `getInt` | Renk, süre |
| Uzun | `5L` | `getLong` | Zaman damgası |
| Ondalık | `1.5f` | `getFloat` | `Health` |
| Çift | `1.5d` | `getDouble` | Konum, hız |
| Yazı | `"ad"` | `getString` | Ad, kimlik |
| Compound | `{a:1}` | `getCompound` | İç içe kayıt |
| Liste | `[1,2]` | `getList` | Bütün elemanları aynı türde |

Her `get...` için bir `set...` vardır: `nbt.setInt("puan", 5)`.

## Üretme

| Çağrı | Not |
| --- | --- |
| `mappet.createCompound()`, `mappet.createList()` | Boş kayıt, boş liste. |
| `mappet.createCompound('{a:1b,ad:"x"}')` | Metinden. Metin bozuksa hata değil **boş** kayıt gelir. |
| `mappet.createCompoundFromJS({ a: 1, ad: "x" })` | Nesneden. Tam sayı `int`, ondalık `double`, `true` bayt olur. |
| `mappet.createListFromJS([1, 2, 3])` | Diziden. |
