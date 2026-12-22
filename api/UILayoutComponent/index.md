# UILayoutComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Düzen kutusunun kendisi: kaydırma ve ızgara ayarları. Öğeleri buna değil, kutunun kurucusuna eklersin.

- Nasıl alınır: `ui.column(4).getCurrent()`, `ui.grid(4).getCurrent()`, `ui.layout().getCurrent()`
- Üst sınıf: [UIParentComponent](../UIParentComponent/index.md); oradaki yöntemler burada da çağrılır
- Ayrıca bak: [Düzen kutuları](../../rehberler/arayuz/duzen-kutulari.md)
- Özgün İngilizce Javadoc: [ai/api/UILayoutComponent.txt](../../ai/api/UILayoutComponent.txt)

## Kaydırma

- [`scroll`](scroll.md): Kutuya kaydırma çubuğu ekler
- [`scrollSize`](scrollSize.md): Kaydırılabilir alanın boyunu piksel olarak elle ayarlar
- [`horizontal`](horizontal.md): Kaydırmayı yatay yapar; `scroll()` ile birlikte kullanılır
- [`scrollTo`](scrollTo.md): Kutuyu verilen piksele kaydırır (0 başı) (yeni sürüm)
- [`scrollToEnd`](scrollToEnd.md): Kutuyu sona kaydırır (yeni sürüm)

## Izgara

- [`items`](items.md): `grid` kutusunda bir satıra kaç öğe konacağını ayarlar
- [`width`](width.md): `grid` kutusunda öğe genişliğini piksel olarak sabitler; satıra sığan kadar öğe konur
