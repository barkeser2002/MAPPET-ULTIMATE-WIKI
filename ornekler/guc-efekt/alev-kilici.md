# Örnek: Alev kılıcı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](alev-kilici-2.md)

**Düzey:** başlangıç · **Tetikleyici:** `AttackEntity` · **Fonksiyon:** `main`

**Tam dosya:** [alev-kilici.js](../../raw/ornekler/guc-efekt/alev-kilici.js) (144 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Bu eşyayla vurulan canlı 4 saniye yanar. Art arda dördüncü vuruşta kurbanın çevresinde alev patlaması olur ve yakındaki öbür canlılar da hasar alır. Vuruşlar arasında 6 saniyeden uzun boşluk kalırsa sayaç baştan başlar.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Herhangi bir kılıcı eline al, scriptli eşya düzenleyicisinde `AttackEntity` tetikleyicisine script bloğu ekle, `Script` alanına `alev-kilici.js` yaz.
- Denemek için bir moba dört kez vur; aksiyon çubuğunda `Alev: 1/4` diye sayar.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `yakma` | Vurulanın kaç saniye yanacağı |
| `patlamaVurus` | Patlama kaçıncı vuruşta olsun |
| `yaricap` | Patlamanın yarıçapı (blok) |
| `hasar` | Patlamanın hasarı (2 = bir kalp) |
| `pencere` | Sayacın sıfırlanması için gereken boşluk (saniye) |
| `ara` | Sayılan iki vuruş arası en az süre (milisaniye) |

## Kod

```javascript
var AYAR = { yakma: 4, patlamaVurus: 4, yaricap: 3.5, hasar: 5, pencere: 6, ara: 400 };

var SAYAC = {};         // oyuncu adı -> { sayi, zaman }
var ICERIDE = false;    // patlamanın hasarı scripti yeniden çağırmasın
```
