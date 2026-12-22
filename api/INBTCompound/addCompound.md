# INBTCompound.addCompound

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addCompound(String key)
```

Anahtara boş bir iç bileşik ekler; aynı anahtarda veri varsa silinir.

## Örnek

```javascript
function main(c)
{
    var ana = mappet.createCompound();

    ana.addCompound("konum");
    ana.getCompound("konum").setInt("x", 10);
    print(ana.stringify());
}
```
