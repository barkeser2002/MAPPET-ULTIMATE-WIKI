# Kopya kâğıdı: Blok ve eşya adları (1.12.2)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](blok-ve-esya-adlari-2.md)

Minecraft 1.13'te birçok ad değişti ve meta kalktı; internetteki listelerin çoğu yenidir. Yanlış ad hata vermez: `createItem` boş eşya, `createBlockState` hava verir. Emin değilsen oyundan oku:

```javascript
function main(c)
{
    var p = c.getSubject(), e = p.getMainItem(), iz = p.rayTraceBlock(16);

    p.send("Elde: " + e.getItem().getId() + " meta " + e.getMeta());

    if (iz.isMissed()) return;

    var b = c.getWorld().getBlock(iz.getBlock());

    p.send("Bakılan: " + b.getBlockId() + " meta " + b.getMeta());
}
```

## Renk metası

Eşyada üçüncü, blokta ikinci değer: `mappet.createItem("minecraft:wool", 16, 14)`, `mappet.createBlockState("minecraft:wool", 14)`.

| Meta | Yün ve benzerleri | Boya (`dye`) | Meta | Yün ve benzerleri | Boya (`dye`) |
| --- | --- | --- | --- | --- | --- |
| 0 | beyaz | siyah (mürekkep) | 8 | açık gri | gri |
| 1 | turuncu | kırmızı | 9 | camgöbeği | pembe |
| 2 | macenta | yeşil | 10 | mor | açık yeşil |
| 3 | açık mavi | kahverengi (kakao) | 11 | mavi | sarı |
| 4 | sarı | mavi (lapis) | 12 | kahverengi | açık mavi |
| 5 | açık yeşil | mor | 13 | yeşil | macenta |
| 6 | pembe | camgöbeği | 14 | kırmızı | turuncu |
| 7 | gri | açık gri | 15 | siyah | beyaz (kemik tozu) |

- Yün sütunu şunlarda da geçerli: `carpet`, `stained_glass`, `stained_glass_pane`, `stained_hardened_clay`, `concrete`, `concrete_powder`, `bed` (eşya).
- Boya sıranın tersidir: `15 - yün`. Sancak (`banner`) boya sırasını kullanır.
- Shulker kutusu ve sırlı terakota renk başına ayrı addır: `red_shulker_box`, `red_glazed_terracotta`. Açık gri burada `silver` yazılır.
