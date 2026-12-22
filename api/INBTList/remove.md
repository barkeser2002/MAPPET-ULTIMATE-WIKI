# INBTList.remove

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void remove(int index)
```

Verilen sıradaki öğeyi siler; sonrakiler bir öne kayar. Döngüde silerken sondan başa git. Bu sırada öğe yoksa hata oluşur.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList("[1,2,3,4]");

    for (var i = liste.size() - 1; i >= 0; i--)
    {
        if (liste.getInt(i) % 2 === 0) liste.remove(i);
    }

    print(liste.stringify()); // [1,3]
}
```
