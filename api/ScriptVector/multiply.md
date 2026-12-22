# ScriptVector.multiply

[← ScriptVector](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector multiply(double scalar)
```

Bütün bileşenleri bir sayıyla çarpar ve yeni vektör döndürür. Yönü istenen uzunluğa getirmek için kullanılır.

## Örnek

```javascript
function main(c)
{
    var itme = c.getSubject().getLook().multiply(1.5);

    c.getSubject().setMotion(itme.x, itme.y, itme.z);
}
```
