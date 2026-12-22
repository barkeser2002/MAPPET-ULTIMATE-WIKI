# FarawayDusmanUI.js

[← Master](../../wiki.md) · Ham kod: [FarawayDusmanUI.js](../../raw/SUNUCU-SKR%C4%B0PTLER/FarawayDusmanUI.js)

Tek kutulu bir menü açar. Yazılan oyuncunun `FarawayDusman` state'ini `true` yapar; [FarawayOrbAgg](../FarawayOrbAgg/index.md) NPC'si bu işareti taşıyanlara saldırır.

**Çalıştırma:** `/mp script exec @p FarawayDusmanUI`, ardından adı yazıp Ekle düğmesine bas.

**Ayarlar:**

- `FarawayDusman`: yazılan state'in adı

**Dikkat:**

- Yalnız çevrimiçi oyuncu eklenir.
- Listeden çıkarma düğmesi yok; işareti silmek için state elle sıfırlanmalı.

Mappet API: `createUI`

## Parçalar
- [main()](main.md)
- [handler()](handler.md)
