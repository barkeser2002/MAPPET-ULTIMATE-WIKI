# IMappetUIBuilder

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Arayüz kurucusu: ekran ayarları, bileşenler ve düzen kutuları buradan eklenir.

- Nasıl alınır: `mappet.createUI(c, "handler")`; düzen kutuları (`column`, `row`, `grid`, `layout`) da yeni bir kurucu döndürür
- Ayrıca bak: [İlk menü](../../rehberler/arayuz/ilk-menu.md) · [Arayüz kopya kâğıdı](../../kopya-kagidi/arayuz.md)
- Özgün İngilizce Javadoc: [ai/api/IMappetUIBuilder.txt](../../ai/api/IMappetUIBuilder.txt)

## Ekran ayarları

- [`background`](background.md): Ekranın arkasına oyunun olağan koyu geçişini koyar
- [`closable`](closable.md): Ekranın Esc ile kapanıp kapanmayacağını seçer (olağan: kapanır)
- [`notClosable`](notClosable.md): Ekranın Esc ile kapatılmasını engeller; `closable(false)` ile aynıdır
- [`paused`](paused.md): Ekran açıkken oyunun duraklatılıp duraklatılmayacağını seçer (olağan: duraklatmaz)
- [`transition`](transition.md): Ekran açılırken oynayacak geçişi seçer: `fade`, `slide_up`, `slide_down`, `slide_left`, `slide_right` ya da `zoom` (yeni sürüm)
- [`getCurrent`](getCurrent.md): Bu kurucunun bağlı olduğu bileşeni döndürür

## Yazı ve düğme

- [`label`](label.md): Tek satırlık yazı ekler
- [`text`](text.md): Genişliğe göre satır kaydıran çok satırlı yazı ekler
- [`button`](button.md): Yazılı düğme ekler
- [`icon`](icon.md): Simge düğmesi ekler
