# INBTList.getByte

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
byte getByte(int index)
```

Verilen sıradaki değeri 8 bit tam sayı (-128..127) olarak döndürür. Öğe yoksa ya da türü farklıysa 0 gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addByte(1);
    print(liste.getByte(0));
}
```
