# ScriptVector.normalize

[← ScriptVector](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector normalize()
```

Aynı yönde, uzunluğu 1 olan yeni vektör döndürür. Uzunluğu 0 olan vektörde sonuç `NaN` olur; iki nokta aynı olabiliyorsa önce `length()` denetle.

## Örnek

```javascript
function main(c)
{
    var fark = mappet.vector(10, 0, 10);

    if (fark.length() > 0) print(fark.normalize().toArrayString());
}
```
