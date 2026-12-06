# Çalışma O6: Genişleyen şok dalgası

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](genisleyen-halka-2.md)

**Düzey:** orta · **Süre:** 40 dk · **Önce oku:** [küre ve dalga](../../rehberler/bloklar/kure-ve-dalga.md), [yarıçap taraması](../../rehberler/hedefleme/yaricap-taramasi.md), [hasar verme](../../rehberler/hasar/hasar-verme.md) · **Önceki:** [B8](../baslangic/yakindakileri-say.md), [O1](atilma.md)

## Görev

Oyuncunun ayağından dışarı doğru yayılan bir şok dalgası yaz:

- Halka her tick yarım blok büyüsün ve 8 blokta sönsün.
- Halkanın üstünde parçacıklar çember çizsin.
- Halka bir canlıya ulaştığında ona 4 hasar versin ve merkezden dışarı itsin.
- Her canlı yalnızca bir kez vurulsun; yeteneği kullanan etkilenmesin.

## İpuçları

- Çemberin noktaları: `x + cos(açı) * r`, `z + sin(açı) * r`. Açıyı 0'dan 2π'ye eşit adımlarla gez.
- Halkanın ulaştığı canlı, merkeze uzaklığı `r`'ye yakın olandır. Tam eşitlik arama; bir kalınlık payı bırak.
- Vurulanları bir nesnede topla ve döngüyle birlikte taşı. Anahtar olarak `getUniqueId()` kullan.
