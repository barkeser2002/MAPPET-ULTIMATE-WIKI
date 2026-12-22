# IScriptEntity.setBurning

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setBurning(int seconds)
```

Varlığı verilen **saniye** kadar yakar; 0 ateşi söndürür. Javadoc metni "tick" der ama birim saniyedir.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setBurning(5); // 5 saniye
}
```
