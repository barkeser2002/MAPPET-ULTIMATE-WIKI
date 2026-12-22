# IAthenaUIElement.value

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement value(double value)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Kaydırıcının değerini ayarlar ya da tuşu yakar (0'dan büyük değer).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.key("W", 40, 20).value(1);
    c.getSubject().openAthenaUI(ui);
}
```
