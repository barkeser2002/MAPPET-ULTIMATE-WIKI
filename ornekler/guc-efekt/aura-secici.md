# Örnek: Aura seçici

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](aura-secici-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [aura-secici.js](../../raw/ornekler/guc-efekt/aura-secici.js) (198 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Sağ tık aurayı açar ve her tıklamada sıradakine geçer: sarmal, gezegen halkası, alev tacı, kar bulutu, kalp atışı. Eğilerek sağ tık kapatır. Son seçim oyuncuda saklanır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `aura-secici.js` yaz.
- Girişte kendiliğinden açılsın istersen `player_login` tetikleyicisine aynı dosyayı `Function: giris` ile bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `tur` | Kaç tick'te bir çizilsin; büyüdükçe daha hafif çalışır |
| `AURALAR` | Her satır bir aura: ad ve çizen işlev |

## Kod

```javascript
var AYAR = { tur: 2 };

var AURALAR = [
    { ad: "§bSarmal", ciz: sarmal },
    { ad: "§eGezegen halkası", ciz: gezegen },
    { ad: "§6Alev tacı", ciz: tac },
    { ad: "§fKar bulutu", ciz: kar },
    { ad: "§cKalp atışı", ciz: kalpAtisi }
];

var ACIK = {}, SIRA = 0;
```
