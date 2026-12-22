# IMappetStates.has

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean has(String id)
```

Bu kimlikte bir state var mı, söyler. "Değer 0" ile "hiç kaydedilmemiş" ayrımı yalnızca bununla yapılır.

## Örnek

```javascript
function main(c)
{
    var st = c.getSubject().getStates();

    if (!st.has("ilk_giris"))
    {
        st.setNumber("ilk_giris", 1);
        c.getSubject().send("Sunucuya hoş geldin!");
    }
}
```
