# Örnek: Athena refleks testi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-refleks-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-refleks.js](../../raw/ornekler/arayuz-minioyun/athena-refleks.js) (117 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Kırmızı ışık rastgele bir süre sonra yeşile döner. Erken basmak ceza süresi yazar, beş turun ortalaması rekorla karşılaştırılır.

![Athena refleks testi taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-refleks.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `TUR` | Tur sayısı |
| `EN_AZ`, `EN_COK` | Yeşil olana kadar bekleme (tick) |
| `ERKEN_CEZA` | Erken basınca yazılan süre (ms) |

## Nasıl çalışır

- Süre sunucuda ölçülür: gecikme (ping) sonuca eklenir. Rekorlar aynı bağlantıyla karşılaştırılabilir.
- Her beklemenin jetonu vardır. Erken basılırsa eski zamanlayıcı ışığı yakamaz.

## Kod

```javascript
// ATHENA REFLEKS TESTİ - Düğme "BAS!" olunca tıkla; beş turun ortalaması rekora yazılır.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa bağla.

var TUR = 5;
var EN_AZ = 25, EN_COK = 90;                 // yeşil olana kadar beklenen süre (tick)
var ERKEN_CEZA = 500;                        // erken basınca yazılan süre (ms)

function oku(ad)
{
    var ham = mappet.get("refleks." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}
```
