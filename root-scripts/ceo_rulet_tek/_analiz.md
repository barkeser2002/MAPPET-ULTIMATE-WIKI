# ceo_rulet_tek.js — analiz

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Oyuncu kayıtlı bir fişe sağ tıklar, fiş silinir ve makine açılır. Her fişin kimliği tek bir makineye bağlıdır ve sunucu kaydında tutulur; yarım kalan ödül girişte geri verilir.

## Giriş noktaları
- [main()](main.md): eldeki fişi harcayıp makineyi açar.
- [fisVer()](fisVer.md): fiş verir.
- [fisVerSlot()](fisVerSlot.md): slot makinesi fişi verir.
- [recover()](recover.md): oyuncu girişi tetikleyicisi; bekleyen ödülü verir.
- [slot()](slot.md): slot makinesini açar.
- [rulet()](rulet.md): ruleti açar.
- [uiHandler()](uiHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Dikkat
- Gerçek para, ışınlama ya da dünya değişikliği içermez.
- Poster ve fiş resimlerinin adresleri örnek adreslerle değiştirildi.

## İlgili rehberler
- [Resim ve ikon çizme](../../rehberler/grafik/resim-ve-ikon.md)
