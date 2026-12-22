# INBTList.getFloat

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getFloat(int index)
```

Verilen sıradaki değeri ondalık sayı (32 bit) olarak döndürür. Öğe yoksa ya da türü farklıysa 0 gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addFloat(0.5);
    print(liste.getFloat(0));
}
```
