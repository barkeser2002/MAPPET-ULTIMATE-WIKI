# Örnek: Şarjlı ışın

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](sarjli-isin-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık (eğilerek) · **Fonksiyon:** `main`

**Tam dosya:** [sarjli-isin.js](../../raw/ornekler/guc-efekt/sarjli-isin.js) (312 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Eğil ve sağ tıkla: elinin önünde bir enerji küresi toplanmaya başlar. Eğilme tuşunu ne kadar uzun tutarsan ışın o kadar kalın ve güçlü olur. Bırakınca ışın çıkar, yolundaki herkese vurur ve seni biraz geri iter.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `sarjli-isin.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `tamSarj` | Tam güç için gereken süre (tick) |
| `menzil` | Işının boyu (blok, en çok 48) |
| `enAzHasar`, `enCokHasar` | Şarja göre hasar |
| `kalinlik` | Tam şarjda ışının yarıçapı |
| `bekleme` | Atıştan sonraki bekleme (saniye) |

## Kod

```javascript
var AYAR = { tamSarj: 60, menzil: 32, enAzHasar: 4, enCokHasar: 18, kalinlik: 1.2, bekleme: 5 };
var IC = [1, 1, 1], DIS = [0.15, 0.6, 1];

var SARJDA = {};        // aynı oyuncu iki kez başlatmasın

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var ad = String(p.getName());

    if (SARJDA[ad]) return;

    if (!p.isSneaking())
    {
        p.sendActionBar("§7Eğilerek kullan ve basılı tut");
        return;
    }

    if (!hazirMi(p, "isin_bekleme", AYAR.bekleme)) return;

    SARJDA[ad] = true;
    sarj(c, ad, 0);
}
```
