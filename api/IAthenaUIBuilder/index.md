# IAthenaUIBuilder

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Athena UI çizim ekranının kurucusu. Oyuncuda athena-ui 1.6.0 ya da üstü gerekir; ekranda en çok 200 öğe olabilir. Yalnızca adanmış (dedicated) sunucuda çalışır; tek oyunculu dünyada `hasAthenaUI()` hep `false` döner.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: `mappet.createAthenaUI(c, "handler")`
- Ayrıca bak: [Athena UI çizim ekranı](../../rehberler/athena-arayuz/index.md) · [Athena UI kopya kâğıdı](../../kopya-kagidi/athena-ui.md)

## Ekran ayarları

- [`id`](id.md): Ekranın kimliğini ayarlar (yoksa `main`)
- [`title`](title.md): Tuvalin üstünde görünen başlığı ayarlar
- [`size`](size.md): Tuval boyutunu ayarlar: 120x80 ile 640x480 arası, yoksa 320x240
- [`background`](background.md): Arkadaki karartmayı ve paneli açar ya da kapatır (olağan: açık)
- [`closable`](closable.md): Ekranın Esc ile kapanıp kapanmayacağını seçer (olağan: kapanır)
- [`glyph`](glyph.md): Oyunun yazı tipinde olmayan bir karakterin yerine ne çizileceğini belirler

## Öğeler

- [`rect`](rect.md): Dolu dikdörtgen ekler
- [`text`](text.md): Yazı ekler
- [`label`](label.md): Kimlikli yazı ekler; metni sonradan `IAthenaUIContext.text(id, metin)` ile değişir
- [`key`](key.md): Klavye tuşu görünümlü kutu ekler (18x18)
- [`button`](button.md): Düğme ekler
- [`slider`](slider.md): Kaydırıcı ekler
- [`link`](link.md): Tıklanabilir yazı ekler
