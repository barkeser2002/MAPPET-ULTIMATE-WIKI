# Anahtar kare koreografisi

[← Teknikler](index.md) · [← Master](../wiki.md)

Bir varlığın zaman içindeki konumunu, yüksekliğini, yönünü ve pozunu birkaç anahtar kareyle tanımlayıp aradaki tick'leri hesaplatmak için.

## Kayıt
`KF(t, a, b, h, dy, pose, ez, arc)`
- `t`: tick
- `a`: [sahne ekseni](sahne-ekseni.md) boyunca konum, `b`: yana kayma (blok)
- `h`: zeminden yükseklik
- `dy`: bakış yönüne eklenen açı (360 = tam dönüş)
- `pose`: [poz](poz-kutuphanesi.md) adı
- `ez`: bu kareye varış eğrisi. `"s"` yumuşak (varsayılan), `"l"` doğrusal, `"o"` hızlı başlayıp yavaşlar, `"i"` yavaş başlayıp hızlanır
- `arc`: iki kare arasına eklenen yay yüksekliği (zıplama, savrulma)

## Ara değer
```javascript
var raw = (t - A.t) / (B.t - A.t);            // 0..1
var e = ease(raw, B.ez);
a = lerp(A.a, B.a, e);
h = lerp(A.h, B.h, e) + B.arc * 4 * raw * (1 - raw);
P = pozKarisim(pozUret(A.pose, t), pozUret(B.pose, t), yumusat(raw));
```
- Aynı değerle art arda iki kare beklemedir.
- 1–3 tick aralıklı kareler ani vuruştur; `"o"` ile sert görünür.
- Poz karışımı her zaman yumuşak eğriyle yapılır, konum eğrisinden bağımsızdır.

Örnek: dovus.js [KF()](../root-scripts/dovus/KF.md), [kareHesapla()](../root-scripts/dovus/kareHesapla.md), [ease()](../root-scripts/dovus/ease.md); kare listeleri [KEY_E()](../root-scripts/dovus/KEY_E.md), [KEY_T()](../root-scripts/dovus/KEY_T.md).
