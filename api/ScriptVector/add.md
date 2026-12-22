# ScriptVector.add

[← ScriptVector](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector add(ScriptVector other)
```

İki vektörün toplamını **yeni** vektör olarak döndürür; eskiler değişmez.

## Örnek

```javascript
function main(c)
{
    // Bakış yönünde 5 blok ilerideki nokta
    var s = c.getSubject();
    var nokta = s.getPosition().add(s.getLook().multiply(5));

    s.send("Nokta: " + nokta.toArrayString());
}
```
