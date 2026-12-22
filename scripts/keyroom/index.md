# keyroom.js

[← Master](../../wiki.md) · Ham kod: [keyroom.js](../../raw/SUNUCU-SKR%C4%B0PTLER/keyroom.js)

Tuş takımlı şifre menüsü (KONSEY KAPISI). Doğru şifrede oyuncuda `keyroom`, üç yanlış denemede `keyroomalarm` olayını tetikler ve kapanır. Girilen rakamlar yıldızla gösterilir, en çok 8 hane yazılır.

**Çalıştırma:** `/mp script exec @p keyroom`; genelde kapı bloğunun tetikleyicisine bağlanır.

**Ayarlar:**

- `handler` içindeki `girilen === ...`: şifre
- `yanlis >= 3`: deneme hakkı

**Dikkat:**

- Şifre kodda açık yazılı; kullanmadan önce değiştir.
- Deneme sayacı menü her açılışta sıfırlanır; kapatıp açan alarmı hiç tetiklemez.

Mappet API: `getStates`, `createUI`, `openUI`, `getUIContext`, `closeUI`, `getName`

## Parçalar
- [panelCiz()](panelCiz.md)
- [main()](main.md)
- [handler()](handler.md) (2 parça)
