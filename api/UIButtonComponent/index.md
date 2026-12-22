# UIButtonComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Düz renkli, yazılı düğme. Değeri her basışta 1 artan bir sayıdır; ilk basışta 2 gelebilir, bu yüzden basılmayı değerle değil `ctx.getLast()` ile yakala.

- Nasıl alınır: `ui.button("Yazı")`
- Üst sınıf: [UILabelBaseComponent](../UILabelBaseComponent/index.md); oradaki yöntemler burada da çağrılır
- [Tam örnek](_giris.md)
- Ayrıca bak: [İlk menü](../../rehberler/arayuz/ilk-menu.md)
- Özgün İngilizce Javadoc: [ai/api/UIButtonComponent.txt](../../ai/api/UIButtonComponent.txt)

## Görünüm

- [`background`](background.md): Düğmenin arka plan rengini değiştirir (`0xRRGGBB`)
- [`noBackground`](noBackground.md): Düğmenin arka planını kaldırır; yalnızca yazı görünür ve tıklanmaya devam eder
