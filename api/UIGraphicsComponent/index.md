# UIGraphicsComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Çizim yüzeyi: dikdörtgen, renk geçişi, gölge, resim, yazı ve simge. Renkler `0xAARRGGBB` biçimindedir; ilk iki hane saydamlıktır (`ff` opak).

Her çizim bir [Graphic](../Graphic/index.md) döndürür. Sonra çizilen öncekinin üstüne gelir.

- Nasıl alınır: `ui.graphics()`
- Üst sınıf: [UIComponent](../UIComponent/index.md); oradaki yöntemler burada da çağrılır
- Ayrıca bak: [Grafik](../../rehberler/grafik/index.md)
- Özgün İngilizce Javadoc: [ai/api/UIGraphicsComponent.txt](../../ai/api/UIGraphicsComponent.txt)

## Şekil

- [`rect`](rect.md): Düz renkli dikdörtgen çizer
- [`gradient`](gradient.md): İki renk arasında geçişli dikdörtgen çizer
- [`shadow`](shadow.md): Kenarları solan gölge çizer

## Resim, yazı ve simge

- [`image`](image.md): Resim çizer
- [`text`](text.md): Yazı çizer
- [`icon`](icon.md): McLib simgesi çizer

## Temizleme

- [`removeAll`](removeAll.md): Yüzeydeki bütün çizimleri siler
