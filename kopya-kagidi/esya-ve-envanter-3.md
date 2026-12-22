# Kopya kâğıdı: Eşya ve envanter

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](esya-ve-envanter-2.md) · [sonraki](esya-ve-envanter-4.md)

## Yuva numaraları

| Yuva | Yer |
| --- | --- |
| 0 ile 8 | Alt çubuk, soldan sağa. Seçili olan: `p.getHotbarIndex()` |
| 9 ile 35 | Ana envanter |
| 36, 37, 38, 39 | Bot, pantolon, göğüslük, kask |
| 40 | Sol el |

Ender sandığı `p.getEnderChest()`, 27 yuva. Tek sandık 27 yuva; büyük sandığın iki yarısı ayrı bloktur, her yarısı kendi 27 yuvasını verir.

## Envanter çağrıları

| Çağrı | Not |
| --- | --- |
| `p.getInventory()`, `dunya.getInventory(x, y, z)` | Oyuncunun, sandığın envanteri. Sandık yoksa `null`. |
| `inv.size()`, `inv.isEmpty()` | Yuva sayısı, bütünüyle boş mu. |
| `inv.getStack(i)` | Yuvadaki eşya; boş yuvada boş eşya. |
| `inv.setStack(i, esya)` | Yuvaya koyar, **eskisinin üstüne yazar**. |
| `inv.removeStack(i)` | Yuvayı boşaltır, eşyayı verir. |
| `inv.clear()` | Zırh dahil her şeyi siler. |
| `p.getMainItem()`, `p.setMainItem(esya)` | Eldeki eşya. Boş elde boş eşya gelir, `null` değil. |
| `p.getOffItem()`, `p.getHelmet()`, `p.setBoots(esya)` | Sol el ve zırh için kısa yollar. |
| `p.giveItem(esya)` | Uygun yuvaya ekler, yer yoksa yere bırakır. |
| `p.giveItem(esya, false, false)` | Sessiz; yer yoksa eşya **kaybolur**. |
