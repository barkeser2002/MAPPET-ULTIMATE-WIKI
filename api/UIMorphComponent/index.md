# UIMorphComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Morph önizlemesi; istenirse oyuncu morph seçebilir. Düzenlenebilirse değeri morph'un NBT bileşiğidir. Çevrilmesini istemiyorsan `enabled(false)` ver.

- Nasıl alınır: `ui.morph(morph)`
- Üst sınıf: [UIComponent](../UIComponent/index.md); oradaki yöntemler burada da çağrılır
- Ayrıca bak: [Önizleme](../../rehberler/arayuz/onizleme.md)
- Özgün İngilizce Javadoc: [ai/api/UIMorphComponent.txt](../../ai/api/UIMorphComponent.txt)

## Morph

- [`morph`](morph.md): Gösterilen morph'u değiştirir
- [`editing`](editing.md): Oyuncunun morph seçmesine ve düzenlemesine izin verir

## Kamera

- [`position`](position.md): Kameranın çevresinde döndüğü noktayı ayarlar (olağan: 0, 1, 0)
- [`rotation`](rotation.md): Kameranın açısını derece olarak ayarlar: `pitch` dikey, `yaw` yatay
- [`distance`](distance.md): Kameranın uzaklığını ayarlar (olağan: 2)
- [`fov`](fov.md): Kameranın görüş açısını ayarlar (olağan: 70)
