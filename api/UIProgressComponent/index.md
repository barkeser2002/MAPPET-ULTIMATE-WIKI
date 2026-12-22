# UIProgressComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

İlerleme çubuğu: can, mana, yükleme ya da görev ilerlemesi. `label` ile ortasına yazı konur.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: `ui.progress()`, `ui.progress(0.5)`
- Üst sınıf: [UILabelBaseComponent](../UILabelBaseComponent/index.md); oradaki yöntemler burada da çağrılır
- Ayrıca bak: [Yeni sürüm: ilerleme çubuğu](../../yenilikler/script/ui-ilerleme.md)

## Değer

- [`value`](value.md): Doluluğu ayarlar: 0 boş, 1 dolu
- [`smooth`](smooth.md): Yeni değere kayarak mı (olağan), hemen mi geçileceğini seçer

## Görünüm

- [`barColor`](barColor.md): Dolu kısmın rengini ayarlar (`0xRRGGBB` ya da `0xAARRGGBB`)
- [`trackColor`](trackColor.md): Boş kısmın rengini ayarlar; olağan değer yarı saydam siyahtır
- [`vertical`](vertical.md): Çubuğu alttan yukarı doldurur
