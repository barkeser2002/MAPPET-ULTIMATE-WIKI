# IAthenaUIElement.id

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement id(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Öğeye kimlik verir; kimliği olan öğe sonradan güncellenebilir. En çok 32 karakter: İngilizce harf (Türkçe harf olmaz), rakam ve `_ . : -`.

Uymayan kimlik sessizce yok sayılır; bu, `button`, `slider`, `label` ve `link` kimlikleri için de geçerlidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.rect(20, 20, 100, 10).id("cubuk").color("green");

    if (c.getSubject().openAthenaUI(ui)) c.getSubject().getAthenaUI().color("cubuk", "red");
}
```
