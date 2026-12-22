# INBTList.setShort

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setShort(int index, short value)
```

Verilen sıradaki öğeyi 16 bit tam sayı ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addShort` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addShort(300);
    liste.setShort(0, 300);
    print(liste.stringify());
}
```
