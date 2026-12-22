# IAthenaUIElement.align

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement align(String align)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Yazının X noktasına göre hizasını ayarlar: `"left"`, `"center"` ya da `"right"`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.text("Sağa yaslı", 310, 10).align("right");
    c.getSubject().openAthenaUI(ui);
}
```
