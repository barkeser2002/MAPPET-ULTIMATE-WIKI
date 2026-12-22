# Örnek: Yörünge bıçakları

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](yorunge-bicaklari-2.md)

**Düzey:** ileri · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [yorunge-bicaklari.js](../../raw/ornekler/guc-efekt/yorunge-bicaklari.js) (343 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Çevrende beş ışık bıçağı döner. Değdikleri canlıya hasar verirler. Yeniden tıkladığında bıçaklardan biri baktığın yöne fırlar ve ilk çarptığı hedefte kaybolur. Bıçaklar 20 saniye sonra ya da hepsi fırlatılınca biter.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `yorunge-bicaklari.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `adet` | Bıçak sayısı |
| `yaricap` | Yörüngenin yarıçapı (blok) |
| `donus` | Dönüş hızı (radyan/tick) |
| `temas`, `firlatma` | Değme ve fırlatma hasarı |
| `sure` | Bıçakların ömrü (saniye) |

## Kod

```javascript
var AYAR = { adet: 5, yaricap: 2.2, donus: 0.16, temas: 3, firlatma: 7, hiz: 1.6, sure: 20, bekleme: 12 };
var RENK = [0.3, 1, 0.9];

var SETLER = {};        // oyuncu adı -> { kalan, bagisik, sonAtis }

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName()), set = SETLER[ad];

    if (set)
    {
        firlat(c, p, ad, set);
        return;
    }

    if (!hazirMi(p, "bicak_bekleme", AYAR.bekleme)) return;

    SETLER[ad] = { kalan: AYAR.adet, bagisik: {}, sonAtis: Date.now() };
    ses(p.getWorld(), "item.armor.equip_diamond", p.getPosition(), 1, 1.3);
    don(c, ad, SETLER[ad], 0);
}
```
