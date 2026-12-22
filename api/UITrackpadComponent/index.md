# UITrackpadComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Sayı kutusu: sürüklenerek, yazılarak ya da yandaki oklarla değiştirilir. Değeri `integer()` verildiyse `getInt`, verilmediyse `getDouble` ile okunur.

- Nasıl alınır: `ui.trackpad(5)`
- Üst sınıf: [UIComponent](../UIComponent/index.md); oradaki yöntemler burada da çağrılır
- [Tam örnek](_giris.md)
- Ayrıca bak: [Bileşenler](../../rehberler/arayuz/bilesenler.md)
- Özgün İngilizce Javadoc: [ai/api/UITrackpadComponent.txt](../../ai/api/UITrackpadComponent.txt)

## Değer ve sınır

- [`value`](value.md): Kutudaki sayıyı değiştirir
- [`min`](min.md): Seçilebilecek en küçük sayıyı ayarlar
- [`max`](max.md): Seçilebilecek en büyük sayıyı ayarlar
- [`limit`](limit.md): En küçük ve en büyük sayıyı birlikte ayarlar; `integer` doğruysa yalnızca tam sayı kabul edilir
- [`integer`](integer.md): Yalnızca tam sayı kabul edilmesini sağlar; `integer(false)` ondalığa döner

## Değişme hızı

- [`increment`](increment.md): Yandaki `<` ve `>` düğmelerinin bir tıklamada ne kadar değiştireceğini ayarlar
- [`amplitudes`](amplitudes.md): Fareyle sürüklerken piksel başına değişimi ayarlar: `normal` olağan, `weak` Alt basılı, `strong` Shift basılıyken
