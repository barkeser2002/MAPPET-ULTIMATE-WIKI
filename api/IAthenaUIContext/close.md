# IAthenaUIContext.close

[← IAthenaUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void close()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ekranı kapatır; `oyuncu.closeAthenaUI()` ile aynı işi yapar.

## Örnek

```javascript
function handler(c)
{
    if (String(c.getValue("id")) === "kapat") c.getSubject().getAthenaUI().close();
}
```
