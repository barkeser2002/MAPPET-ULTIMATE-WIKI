# INBTCompound.equals

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean equals(INBTCompound compound)
```

İki bileşik aynı mı, söyler; anahtar sırası önemsizdir.

## Örnek

```javascript
function main(c)
{
    var a = mappet.createCompound("{x:1,y:2}");
    var b = mappet.createCompound("{y:2,x:1}");

    print(a.equals(b)); // true
}
```
