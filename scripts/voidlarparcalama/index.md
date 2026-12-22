# voidlarparcalama.js

[← Master](../../wiki.md) · Ham kod: [voidlarparcalama.js](../../raw/SUNUCU-SKR%C4%B0PTLER/voidlarparcalama.js)

[voidlarspine](../voidlarspine/index.md) kopyası: resimli, 10 hasarlı mermi atar; bakılan oyuncuda (32 blok) `VoidlarParcalama` olayını tetikler.

**Çalıştırma:** Bir oyuncuya nişan alıp çalıştır: `/mp script exec @p voidlarparcalama`. Blockbuster kurulu olmalı.

**Ayarlar:**

- `Speed` = 10.0, `Damage` = 10.0: mermi hızı ve hasarı

**Dikkat:**

- Merminin doku adresi yanlış yazılmış (alan adında ve uzantıda harf eksik); resim yüklenmez.
- Olay merminin çarpmasını beklemez, ateş anında nişandaki oyuncuda tetiklenir.

Mappet API: `shootBBGunProjectile`

## Parçalar
- [main()](main.md)
