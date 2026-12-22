# Örnek: Hız birikimi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](hiz-birikimi-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık ve `player_login` · **Fonksiyon:** `main`, `giris`

**Tam dosya:** [hiz-birikimi.js](../../raw/ornekler/guc-efekt/hiz-birikimi.js) (223 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Güç açıkken koşmaya devam ettikçe hız birikir, durunca hızla kaybolur. Birikim arttıkça ardında kalan izin rengi maviden kırmızıya döner. Yüzde 80'in üstünde bir canlıya çarparsan onu savurursun ve hızının yarısını kaybedersin.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `hiz-birikimi.js` yaz.
- Sunucu tetikleyicilerinden `player_login` için bir script bloğu ekle: `Script` alanı `hiz-birikimi.js`, `Function` alanı `giris`. Güç açıkken çıkan oyuncunun hızını düzeltir.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `enCok` | Tam birikimde yürüme hızı çarpanı |
| `dolma` | Koşarken her turda eklenen birikim |
| `bosalma` | Dururken her turda kaybolan birikim |
| `carpma` | Çarpmanın çalıştığı en az birikim |

## Kod

```javascript
var AYAR = { enCok: 2.8, dolma: 0.03, bosalma: 0.12, carpma: 0.8, hasar: 7, tur: 4 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Hız birikimi");

    if (!no)
    {
        normale(p);
        return;
    }

    p.getStates().setNumber("hizbirikimi_acik", 1);
    dongu(c, String(p.getName()), no, { k: 0, once: p.getPosition() });
}
```
