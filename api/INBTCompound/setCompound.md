# INBTCompound.setCompound

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setCompound(String key, INBTCompound value)
```

Anahtara iç bileşik koyar.

## Örnek

```javascript
function main(c)
{
    var ana = mappet.createCompound();
    var konum = mappet.createCompound();

    konum.setInt("x", 10);
    ana.setCompound("konum", konum);
    print(ana.stringify()); // {konum:{x:10}}
}
```
