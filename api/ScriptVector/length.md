# ScriptVector.length

[← ScriptVector](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double length()
```

Vektörün uzunluğunu döndürür. İki noktanın farkına uygulanınca aradaki mesafeyi verir.

## Örnek

```javascript
function main(c)
{
    var ev = mappet.vector(0, 64, 0);
    var uzaklik = c.getSubject().getPosition().subtract(ev).length();

    c.getSubject().send("Eve uzaklık: " + Math.round(uzaklik));
}
```
