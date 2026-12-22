# IAthenaUIElement.color

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement color(String color)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Rengi ayarlar: `"#RRGGBB"`, `"#AARRGGBB"` ya da bir ad: `accent`, `hi`, `text`, `dim`, `green`, `red`, `amber`, `white`, `black`, `panel`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.text("Uyarı", 20, 20).color("amber");
    ui.rect(20, 40, 80, 10).color("#99FF5555");
    c.getSubject().openAthenaUI(ui);
}
```
