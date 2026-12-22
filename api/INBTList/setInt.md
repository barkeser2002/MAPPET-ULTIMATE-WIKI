# INBTList.setInt

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setInt(int index, int value)
```

Verilen sıradaki öğeyi tam sayı ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addInt` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addInt(42);
    liste.setInt(0, 42);
    print(liste.stringify());
}
```
