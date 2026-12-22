# INBTList.setDouble

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setDouble(int index, double value)
```

Verilen sıradaki öğeyi ondalık sayı (64 bit) ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addDouble` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addDouble(3.75);
    liste.setDouble(0, 3.75);
    print(liste.stringify());
}
```
