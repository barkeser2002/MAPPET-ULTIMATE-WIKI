# INBTList.getInt

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getInt(int index)
```

Verilen sıradaki değeri tam sayı olarak döndürür. Öğe yoksa ya da türü farklıysa 0 gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addInt(42);
    print(liste.getInt(0));
}
```
