# INBTList.getBoolean

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean getBoolean(int index)
```

Verilen sıradaki değeri doğru/yanlış değer olarak döndürür. Öğe yoksa ya da türü farklıysa `false` gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addBoolean(true);
    print(liste.getBoolean(0));
}
```
