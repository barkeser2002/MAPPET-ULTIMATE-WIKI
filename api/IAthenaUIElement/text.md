# IAthenaUIElement.text

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement text(String text)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Öğenin yazısını ayarlar: kaydırıcının başlığı ya da düğme, etiket ve bağlantının metni.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.slider("ses", 60, 60, 200, 0, 100, 50).text("Ses düzeyi");
    c.getSubject().openAthenaUI(ui);
}
```
