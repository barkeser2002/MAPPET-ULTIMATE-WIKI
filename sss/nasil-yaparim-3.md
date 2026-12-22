# SSS: Nasıl yaparım

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/6 · [önceki](nasil-yaparim-2.md) · [sonraki](nasil-yaparim-4.md)

## Eşya

- **Eşya nasıl veririm?** `p.giveItem(mappet.createItem("minecraft:diamond", 3));` [eşya oluşturma](../rehberler/envanter/esya-olusturma.md)
- **Eşyaya ad ve açıklama nasıl eklerim?** `esya.setDisplayName("§6Ad");` ve `esya.addLore("§7Açıklama");`
- **Elindeki eşyayı nasıl öğrenirim?** `p.getMainItem().getItem().getId()` [çalışma B13](../calismalar/baslangic/elindeki-esya.md)
- **Eşyayı ücret olarak nasıl alırım?** Envanterde say, yeterse düş. [eşyayla ödeme](../rehberler/envanter/esyayla-odeme.md)
- **Envanteri nasıl temizlerim?** `p.getInventory().clear();` Geri dönüşü yoktur, önce [kaydet](../rehberler/envanter/esya-kaydetme.md).
- **Eşyaya güç nasıl bağlarım?** Scripti sağ tık tetikleyicilerine ekle. [scripti eşyaya bağlama](../rehberler/esya-tetikleyici/scripti-baglama.md)

## Blok ve dünya

- **Blok nasıl koyarım?** `dunya.setBlock(mappet.createBlockState("minecraft:stone", 0), x, y, z);` [blok okuma ve koyma](../rehberler/bloklar/blok-okuma-ve-koyma.md)
- **Baktığı bloğu nasıl bulurum?** `p.rayTraceBlock(32)`, sonra `isMissed()` ve `getBlock()`. [bakılan blok](../rehberler/hedefleme/bakilan-blok.md)
- **Bir alanı nasıl doldururum?** `dunya.fill(durum, x1, y1, z1, x2, y2, z2);` [çalışma O13](../calismalar/orta/alan-doldurma.md)
- **Bir alanı nasıl korurum?** `block_break` ve `block_place` içinde `c.cancel()`. [çalışma O10](../calismalar/orta/korumali-bolge.md)
- **Gündüz nasıl yaparım, yağmuru nasıl durdururum?** `dunya.setTime(1000);` ve `dunya.setRaining(false);`
