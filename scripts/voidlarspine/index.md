# voidlarspine.js

[← Master](../../wiki.md) · Ham kod: [voidlarspine.js](../../raw/SUNUCU-SKR%C4%B0PTLER/voidlarspine.js)

Baktığın yöne resimli, 10 hasarlı, yerçekimsiz bir Blockbuster mermisi atar; o anda bakılan oyuncuda (32 blok) `VoidlarSpine` olayını tetikler.

**Çalıştırma:** Bir oyuncuya nişan alıp çalıştır: `/mp script exec @p voidlarspine`. Blockbuster kurulu olmalı.

**Ayarlar:**

- `Speed` = 10.0, `Damage` = 10.0: mermi hızı ve hasarı
- `Texture`: merminin resmi
- `rayTrace(32)`: olay menzili

**Dikkat:**

- Olay merminin çarpmasını beklemez; mermi ıskalasa da tetiklenir.
- `FireCommand` içindeki sesin mermi scriptle atılınca çalıp çalmadığı koddan anlaşılmıyor.

Mappet API: `shootBBGunProjectile`

## Parçalar
- [main()](main.md)
