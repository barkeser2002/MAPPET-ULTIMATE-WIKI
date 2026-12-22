# INBTList.setByte

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setByte(int index, byte value)
```

Verilen sıradaki öğeyi 8 bit tam sayı (-128..127) ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addByte` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addByte(1);
    liste.setByte(0, 1);
    print(liste.stringify());
}
```
