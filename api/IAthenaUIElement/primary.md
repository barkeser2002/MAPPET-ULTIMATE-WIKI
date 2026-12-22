# IAthenaUIElement.primary

[← IAthenaUIElement](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IAthenaUIElement primary()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Düğmeyi vurgu renginde çizer. Ekrandaki ana eylem için kullan.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createAthenaUI();

    ui.button("tamam", "Tamam", 110, 80, 100, 18).primary();
    c.getSubject().openAthenaUI(ui);
}
```
