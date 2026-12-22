# UIComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](index-2.md)

Bütün arayüz bileşenlerinin ortak yöntemleri: kimlik, konum, boyut, görünürlük, kısayol ve sağ tık menüsü.

- Nasıl alınır: `IMappetUIBuilder` yöntemlerinden (`ui.button(...)`) ya da handler'da `ctx.get("id")`
- Alt sınıflar: [UIParentComponent](../UIParentComponent/index.md), [UILabelBaseComponent](../UILabelBaseComponent/index.md), [UIClickComponent](../UIClickComponent/index.md), [UIGraphicsComponent](../UIGraphicsComponent/index.md), [UIIconButtonComponent](../UIIconButtonComponent/index.md), [UIMorphComponent](../UIMorphComponent/index.md), [UIStackComponent](../UIStackComponent/index.md), [UIStringListComponent](../UIStringListComponent/index.md), [UITrackpadComponent](../UITrackpadComponent/index.md), [UISoundComponent](../UISoundComponent/index.md)
- Ayrıca bak: [Yerleşim](../../rehberler/arayuz/yerlesim.md) · [Bileşenler](../../rehberler/arayuz/bilesenler.md)
- Özgün İngilizce Javadoc: [ai/api/UIComponent.txt](../../ai/api/UIComponent.txt)

Yöntem grupları: [Kimlik ve durum](index.md) · [Konum](index-2.md) · [Boyut](index-2.md) · [Hizalama noktası](index-2.md) · [Boşluk (yalnızca düzen kutularında)](index-2.md) · [Kısayol ve sağ tık menüsü](index-3.md) · [Yer tutucu ve animasyon (yeni sürüm)](index-3.md)

## Kimlik ve durum

- [`id`](id.md): Bileşene kimlik verir
- [`visible`](visible.md): Bileşeni gösterir ya da gizler
- [`enabled`](enabled.md): Bileşenin girdi almasını açar ya da kapatır
- [`tooltip`](tooltip.md): Fareyle üzerine gelince çıkan ipucunu ayarlar
- [`updateDelay`](updateDelay.md): Değerin handler'a gönderilmesini verilen milisaniye kadar bekletir
