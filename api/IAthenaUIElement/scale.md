# IAthenaUIElement.scale

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement scale(float scale)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Yazı ölçeğini ayarlar (0.5 ile 4 arası). Yazı, etiket ve bağlantıda etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.text("BÖLÜM 1", 160, 60).scale(3).align("center");
    c.getSubject().openAthenaUI(ui);
}
```
