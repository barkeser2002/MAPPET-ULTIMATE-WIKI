# IAthenaUIElement

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Athena tuvalindeki tek bir öğe. Görünüm ayarları zincirleme yazılır.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: `ui.rect(...)`, `ui.text(...)`, `ui.button(...)` gibi [IAthenaUIBuilder](../IAthenaUIBuilder/index.md) çağrılarından
- Ayrıca bak: [Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)

## Kimlik ve metin

- [`id`](id.md): Öğeye kimlik verir; kimliği olan öğe sonradan güncellenebilir
- [`text`](text.md): Öğenin yazısını ayarlar: kaydırıcının başlığı ya da düğme, etiket ve bağlantının metni
- [`code`](code.md): Bağlantı öğesinin tıklanınca göndereceği kodu ayarlar

## Görünüm

- [`color`](color.md): Rengi ayarlar: `"#RRGGBB"`, `"#AARRGGBB"` ya da bir ad: `accent`, `hi`, `text`, `dim`, `green`, `red`, `amber`, `white`, `black`, `panel`
- [`scale`](scale.md): Yazı ölçeğini ayarlar (0.5 ile 4 arası)
- [`align`](align.md): Yazının X noktasına göre hizasını ayarlar: `"left"`, `"center"` ya da `"right"`
- [`wh`](wh.md): Genişlik ve yüksekliği ayarlar
- [`primary`](primary.md): Düğmeyi vurgu renginde çizer

## Değer

- [`value`](value.md): Kaydırıcının değerini ayarlar ya da tuşu yakar (0'dan büyük değer)
- [`step`](step.md): Kaydırıcının adımını ayarlar. 0 ise alt ve üst sınır arasındaki her değer seçilebilir
