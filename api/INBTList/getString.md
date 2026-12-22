# INBTList.getString

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getString(int index)
```

Verilen sıradaki değeri metin olarak döndürür. Öğe yoksa ya da türü farklıysa boş metin gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addString("kule");
    print(liste.getString(0));
}
```
