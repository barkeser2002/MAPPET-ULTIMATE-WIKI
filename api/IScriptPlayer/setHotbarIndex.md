# IScriptPlayer.setHotbarIndex

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setHotbarIndex(int slot)
```

Seçili hızlı erişim yuvasını değiştirir. 0-8 dışındaki değer yok sayılır.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setHotbarIndex(0);
}
```
