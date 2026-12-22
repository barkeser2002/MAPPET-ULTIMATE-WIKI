# IMappetStates.getNumber

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getNumber(String id)
```

Sayı değerini döndürür. State yoksa ya da değeri metinse 0 gelir.

## Örnek

```javascript
function main(c)
{
    var para = c.getSubject().getStates().getNumber("para");

    c.getSubject().send("Paran: " + para);
}
```
