# Graphic

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Çizim yüzeyindeki tek bir şekil. Konum ve boyut yöntemleri [UIComponent](../UIComponent/index.md) ile aynı mantıkla çalışır.

- Nasıl alınır: `ui.graphics()` üstündeki `rect`, `gradient`, `image`, `text`, `icon`, `shadow` çağrılarından
- Ayrıca bak: [Grafik](../../rehberler/grafik/index.md)
- Özgün İngilizce Javadoc: [ai/api/Graphic.txt](../../ai/api/Graphic.txt)

## Konum

- [`x`](x.md): Sol kenarın çizim yüzeyine göre yerini piksel olarak ayarlar
- [`y`](y.md): Üst kenarın çizim yüzeyine göre yerini piksel olarak ayarlar
- [`xy`](xy.md): X ve Y konumunu çizim yüzeyine göre piksel olarak birlikte ayarlar
- [`rx`](rx.md): X konumunu çizim yüzeyinin genişliğine oranla ayarlar: 0 sol, 0.5 orta, 1 sağ
- [`ry`](ry.md): Y konumunu çizim yüzeyinin yüksekliğine oranla ayarlar: 0 üst, 0.5 orta, 1 alt
- [`rxy`](rxy.md): X ve Y konumunu oranla birlikte ayarlar

## Boyut

- [`w`](w.md): Genişliği piksel olarak ayarlar
- [`h`](h.md): Yüksekliği piksel olarak ayarlar
- [`wh`](wh.md): Genişlik ve yüksekliği piksel olarak birlikte ayarlar
- [`rw`](rw.md): Genişliği çizim yüzeyinin genişliğine oranla ayarlar (1 tamamı)
- [`rh`](rh.md): Yüksekliği çizim yüzeyinin yüksekliğine oranla ayarlar (1 tamamı)
- [`rwh`](rwh.md): Genişlik ve yüksekliği çizim yüzeyinin boyutuna oranla birlikte ayarlar

## Hizalama noktası

- [`anchor`](anchor.md): Çizimin hangi noktasının verilen konuma oturacağını seçer: 0 sol/üst, 0.5 orta, 1 sağ/alt
- [`anchorX`](anchorX.md): Hizalama noktasını yalnızca yatayda ayarlar: 0 sol, 0.5 orta, 1 sağ
- [`anchorY`](anchorY.md): Hizalama noktasını yalnızca dikeyde ayarlar: 0 üst, 0.5 orta, 1 alt

## Görünürlük

- [`hoverOnly`](hoverOnly.md): Şekli yalnızca fare üzerindeyken gösterir
