# IScriptFactory.random

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double random(double max)
double random(double min, double max)
double random(double min, double max, long seed)
```

Rastgele ondalık sayı üretir; üst sınır dahil değildir. Tam sayı için `Math.floor` ile sar.

- `random(max)`: 0 ile `max` arası
- `random(min, max)`: `min` ile `max` arası
- `random(min, max, seed)`: aynı tohum hep aynı sonucu verir

## Örnek

```javascript
function main(c)
{
    var zar = Math.floor(mappet.random(1, 7)); // 1..6

    c.send("Zar: " + zar);
}
```
