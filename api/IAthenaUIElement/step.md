# IAthenaUIElement.step

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement step(double step)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kaydırıcının adımını ayarlar. 0 ise alt ve üst sınır arasındaki her değer seçilebilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.slider("adet", 60, 60, 200, 0, 64, 16).step(8).text("Adet");
    c.getSubject().openAthenaUI(ui);
}
```
