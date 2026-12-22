# Kopya kâğıdı: Eşya ve envanter

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](esya-ve-envanter.md) · [sonraki](esya-ve-envanter-3.md)

## Eşyayı okuma ve değiştirme

| Çağrı | Verdiği ya da yaptığı |
| --- | --- |
| `e.isEmpty()` | Boş mu. Her okumadan önce sor. |
| `e.getItem().getId()` | `"minecraft:diamond"`. Kimlik yığında değil, `getItem()` içindedir. |
| `e.getCount()`, `e.setCount(n)`, `e.add(n)` | Adet; `add(-1)` bir azaltır. |
| `e.getMaxCount()` | Yığın sınırı: 64, 16 ya da 1. |
| `e.getMeta()`, `e.setMeta(n)` | Alt tür; alet ve zırhta alınan yıpranma. |
| `e.getDisplayName()`, `e.setDisplayName("§6Ad")` | Görünen ad. |
| `e.getLoreList()`, `e.addLore("§7satır")` | Açıklama satırları (Java listesi). |
| `e.setLore(i, "...")`, `e.clearAllLores()` | Satırı değiştirir; hepsini siler. Olmayan satırda `setLore` hata verir. |
| `e.isUnbreakable()`, `e.setUnbreakable(true)` | Kırılmazlık. |
| `e.clearAllEnchantments()` | Büyüleri siler. Eklemek NBT ile: [NBT](nbt.md). |
| `e.addCanDestroyBlock("minecraft:stone")` | Macera kipinde kırabileceği blok. |
| `e.hasData()`, `e.getData()`, `e.setData(nbt)` | NBT etiketi var mı, oku, yaz. |
| `e.serialize()` | Eşyanın tamamı NBT olarak; saklamak için. |
| `e.copy()` | Bağımsız kopya. |

**Sıra tuzağı:** hiç etiketi olmayan düz eşyada `addLore` ve `setUnbreakable` sessizce hiçbir şey yapmaz. Önce `setDisplayName` çağır; o, etiketi kendisi oluşturur. Adı değişmesin istiyorsan `e.setData(e.getData())` da etiketi açar.

```javascript
var kilic = mappet.createItem("minecraft:diamond_sword");

kilic.setDisplayName("§bBuz Kılıcı");       // önce ad
kilic.addLore("§7Vurduğunu yavaşlatır");
kilic.setUnbreakable(true);
p.giveItem(kilic);
```
