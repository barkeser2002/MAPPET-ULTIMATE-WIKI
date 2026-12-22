# INBTList.getDouble

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getDouble(int index)
```

Verilen sıradaki değeri ondalık sayı (64 bit) olarak döndürür. Öğe yoksa ya da türü farklıysa 0 gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addDouble(3.75);
    print(liste.getDouble(0));
}
```
