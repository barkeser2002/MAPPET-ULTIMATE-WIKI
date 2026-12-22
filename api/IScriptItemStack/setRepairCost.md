# IScriptItemStack.setRepairCost

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setRepairCost(int cost)
```

Örste onarım için gereken ek seviye maliyetini ayarlar. Çok büyük değer onarımı fiilen engeller.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (!esya.isEmpty()) esya.setRepairCost(1000);
}
```
