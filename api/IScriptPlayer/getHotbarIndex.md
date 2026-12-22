# IScriptPlayer.getHotbarIndex

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getHotbarIndex()
```

Seçili hızlı erişim yuvasını döndürür (0-8).

## Örnek

```javascript
function main(c)
{
    c.getSubject().send("Seçili yuva: " + (c.getSubject().getHotbarIndex() + 1));
}
```
