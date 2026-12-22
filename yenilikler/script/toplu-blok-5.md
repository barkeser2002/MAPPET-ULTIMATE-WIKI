# Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](toplu-blok-4.md)

## Sınırlar ve dikkat edilecekler

- **Uyarı sıklığı:** Uyarı en fazla 10 saniyede bir loglanır. Bu sınır **tüm sunucu genelinde tek bir zaman damgasıdır** (`static lastVolumeWarning`), script başına değildir. Aynı 10 saniye içinde başka büyük bir çağrı sessiz kalır.
- **Enforce açıkken:** Büyük çağrı script hatası verir. Hata, script'in normal hata akışına girer ve `scripts.disable_after_errors` açıksa oradaki sayıya eklenir.
- **force bilinçli kullanılmalı:** `true` yalnızca alan gerçekten o kadar büyükse verilmeli. Bir döngü içinde `true` ile büyük kutu doldurmak sunucu tick'ini uzatır.
- **Yarıçaplı replaceBlocks:** Hacim, küreyi çevreleyen kutuya göre hesaplanır. `force` verilemediği için sınırı bilerek aşacaksan iki köşeli biçimi kullan.
- **Chunk yüklü değilse:** `fill` ve `replaceBlocks` yüklü olmayan chunk'lardaki blokları sessizce atlar. `fillTileEntities` ise yüklü olmayan bir chunk'a gelince script hatasıyla yarıda kalır; önce alanın yüklü olduğundan emin ol. Hacim kontrolü yine tüm kutu için yapılır.
- **Tile entity taşımayan blok:** `fillTileEntities` ve `tileData` alan `replaceBlocks`, tile entity'si olmayan bir blok verilirse script hatası verir.

- **`getEntities` ayrı bir sınır kullanır:** `getEntities(x1, y1, z1, x2, y2, z2)` kutunun bir kenarı 100 bloktan uzunsa boş liste döndürür; sınırı kaldırmak için son argüman olarak `true` ver. `scripts.max_fill_volume` bu metodu etkilemez.
