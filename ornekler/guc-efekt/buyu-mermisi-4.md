# Örnek: Büyü mermisi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](buyu-mermisi-3.md)

## Nasıl çalışıyor

- Hızlı mermi bir tick'te bir bloktan fazla yol alır. Yalnızca vardığı noktaya bakılsaydı ince duvarların ve canlıların içinden geçerdi; bu yüzden iki nokta arasındaki bütün yol taranır.
- `yoldakiler` canlıları mermiye uzaklığına göre sıralı verir, `[0]` ilk çarpılandır. Kimse yoksa `undefined` olur.
- `engel` duvardan önceki son boş noktayı verir; patlama bloğun içinde değil önünde çizilir. Çim ve çiçek gibi içinden geçilen bloklar mermiyi durdurmaz.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Yerçekimi ekle: her turda `yon.y -= 0.03` yap, el bombası gibi kavis çizsin.
- Delici mermi: `vurulan` bulununca patlatma, hasar ver ve yoluna devam et (vurulanları bir listede tut).
- Yeni tür için tabloya bir satır yeter; `etki` işlevine istediğini yaz.

## İlgili sayfalar

- [CustomData ile ayar gönderme](../../rehberler/esya-tetikleyici/scripti-baglama.md)
- [Güdümlü küreler](gudumlu-kureler.md)
- [Element asası (tam sistem)](element-asasi.md)
