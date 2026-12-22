# IAthenaUIElement.wh

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement wh(int w, int h)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Genişlik ve yüksekliği ayarlar. Dikdörtgen, tuş, düğme ve kaydırıcıda etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.key("space", 20, 20).wh(90, 18);
    c.getSubject().openAthenaUI(ui);
}
```
