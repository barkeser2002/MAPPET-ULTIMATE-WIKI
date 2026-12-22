# IMappetStates.add

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double add(String id, double value)
```

Sayıya ekler (eksi değer çıkarır) ve yeni toplamı döndürür. State yoksa 0'dan başlar; değer metinse değişmez.

## Örnek

```javascript
function main(c)
{
    var para = c.getSubject().getStates().add("para", 50);

    c.getSubject().send("+50! Yeni bakiye: " + para);
}
```
