# INBTList.setLong

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setLong(int index, long value)
```

Verilen sıradaki öğeyi 64 bit tam sayı ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addLong` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addLong(1700000);
    liste.setLong(0, 1700000);
    print(liste.stringify());
}
```
