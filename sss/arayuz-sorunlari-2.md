# SSS: Menü sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](arayuz-sorunlari.md)

## Menüdeki yazı değişmiyor

- Açık menüde bileşen `ctx.get("id")` ile alınır ve `.label("...")` ile değiştirilir. Handler bittiğinde değişiklik kendiliğinden gider; zamanlanmış bir fonksiyonda değiştirdiysen `ctx.sendToPlayer()` çağır.
- `data.setString(...)` oyuncunun ekranındaki yazı kutusunu değiştirmez; o yalnızca sunucudaki kopyadır.
- Çok şey değişecekse menüyü yeniden kurup yeniden açmak daha kolaydır ([canlı güncelleme](../rehberler/arayuz/canli-guncelleme.md), [çalışma İ3](../calismalar/ileri/canli-menu.md)).

## Menü açıkken sayaç ya da oyun duruyor

Tek oyunculu dünyada menü oyunu duraklatır; zamanlanmış döngüler de bekler. Kurucuda `ui.paused(false)` çağır.

## Oyuncu menüyü ESC ile kapatınca temizlik yapılmıyor

Kapanışta handler bir kez daha çağrılır ve `ctx.isClosed()` doğru döner. Temizliği orada yap, sonra çık ([kapanış ve ayarlar](../rehberler/arayuz/kapanis-ve-ayarlar.md)). Oyuncunun bağlantısı koparsa bu çağrıya güvenme; yarım kalan işi bitiş zamanıyla da sınırla.

## Bileşenler üst üste biniyor ya da ekrandan taşıyor

Oyuncuların ekran boyutu farklıdır. Sabit piksel yerine oranlı yerleşim (`rxy`, `rwh`, `anchor`) ya da dizen kutular (`column`, `row`) kullan ([yerleşim](../rehberler/arayuz/yerlesim.md), [düzen kutuları](../rehberler/arayuz/duzen-kutulari.md)).
