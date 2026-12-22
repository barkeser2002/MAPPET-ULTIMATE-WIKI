# Power.js

[← Master](../../wiki.md) · Ham kod: [Power.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Power.js)

10 saniyelik tıklama testi. Ekrandaki VURUŞ kutusuna basıldıkça saniye başına tıklama vuruş gücü olarak yazılır; bitince sonuç başlıkta gösterilmek üzere yazılmıştır.

**Çalıştırma:** `/mp script exec @p Power`. Yalnız kodda adı yazılı oyuncuda açılır.

**Ayarlar:**

- `cps_time` = 10: test süresi (saniye; bölmelerdeki 10 ile birlikte değiştir)
- `main` ve `finish` içindeki ad denetimleri: izinli oyuncu

**Dikkat:**

- `main` ile `finish` farklı oyuncu adı ister. Bu yüzden süre bitince sonuç çıkmaz ve ekran kapanmaz; ekran `notClosable` olduğu için oyuncu içinde kalır. İki adı aynı yap.

Mappet API: `createUI`, `getStates`, `getUIContext`

## Parçalar
- [main()](main.md)
- [tick()](tick.md)
- [handler()](handler.md)
- [updateUI()](updateUI.md)
- [finish()](finish.md)
