# CircuitNoWayOut.js

[← Master](../../wiki.md) · Ham kod: [CircuitNoWayOut.js](../../raw/SUNUCU-SKR%C4%B0PTLER/CircuitNoWayOut.js)

Oyuncu, kodda adı yazılı tek bir oyuncudan 30 bloktan fazla uzaklaşmışsa onun yanına ışınlar. O kişi çevrimiçi değilse bir şey yapmaz.

**Çalıştırma:** Her çalıştırma tek denetim yapar: `/mp script exec @p CircuitNoWayOut`. Sürekli sınır için tekrarlayan bir komut ya da tetikleyici gerekir.

**Ayarlar:**

- `getPlayer(...)`: merkezdeki oyuncunun adı
- `30 * 30`: izin verilen uzaklığın karesi

**Dikkat:**

- Boyut denetimi yok; oyuncular farklı boyuttaysa yalnız koordinatlar karşılaştırılır.

## Parçalar
- [main()](main.md)
