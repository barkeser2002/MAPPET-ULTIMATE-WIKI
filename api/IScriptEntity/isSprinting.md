# IScriptEntity.isSprinting

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isSprinting()
```

Koşuyor mu, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().isSprinting()) c.getSubject().addMotion(0, 0.3, 0);
}
```
