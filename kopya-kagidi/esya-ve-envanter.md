# Kopya kâğıdı: Eşya ve envanter

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](esya-ve-envanter-2.md)

Anlatımı: [eşya oluşturma](../rehberler/envanter/esya-olusturma.md), [envanter okuma](../rehberler/envanter/envanter-okuma.md). API: [IScriptItemStack](../api/IScriptItemStack/index.md), [IScriptInventory](../api/IScriptInventory/index.md).

## Eşya üretme

| Çağrı | Not |
| --- | --- |
| `mappet.createItem("minecraft:diamond", 3)` | Kimlik ve adet. Adet yazılmazsa 1. |
| `mappet.createItem("minecraft:wool", 16, 14)` | Sondaki meta: renk, tür. |
| `mappet.createItemNBT('{id:"minecraft:stick",Count:1b}')` | NBT metninden. |
| `mappet.createItem(nbt)` | `serialize()` ile saklanan eşyayı geri üretir. |

Tanınmayan kimlik hata vermez, **boş eşya** verir. "Eşya gelmiyor" derken ilk bakılacak yer `esya.isEmpty()` ve yazım: `minecraft:diamond_sword`, `minecraft:diamondsword` değil.
