# IAthenaUIElement.code

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement code(String code)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bağlantı öğesinin tıklanınca göndereceği kodu ayarlar. `/` ile başlayan kod oyuncunun komutu olarak çalışır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.link("ev", "Eve dön", "/spawn", 20, 20).code("/home");
    c.getSubject().openAthenaUI(ui);
}
```
