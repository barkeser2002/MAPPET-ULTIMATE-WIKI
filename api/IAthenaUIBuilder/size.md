# IAthenaUIBuilder.size

[← IAthenaUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIBuilder size(int w, int h)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tuval boyutunu ayarlar: 120x80 ile 640x480 arası, yoksa 320x240. Bütün koordinatlar bu tuvale göredir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI().size(480, 270);

    ui.text("Geniş tuval", 240, 20).align("center");
    c.getSubject().openAthenaUI(ui);
}
```
