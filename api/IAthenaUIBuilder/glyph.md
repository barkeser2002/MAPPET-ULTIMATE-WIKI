# IAthenaUIBuilder.glyph

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIBuilder glyph(String character, String replacement)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Oyunun yazı tipinde olmayan bir karakterin yerine ne çizileceğini belirler. Karakter tek harf ya da `U+XXXX`, karşılığı en çok 8 karakterdir; en çok 64 eşleme yapılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI().glyph("U+2183", "C");

    ui.text("\u2183 eşlenen karakter", 20, 20);
    c.getSubject().openAthenaUI(ui);
}
```
