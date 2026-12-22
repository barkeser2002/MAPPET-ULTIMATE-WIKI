# INBTList.setBoolean

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setBoolean(int index, boolean value)
```

Verilen sıradaki öğeyi doğru/yanlış değer ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addBoolean` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addBoolean(true);
    liste.setBoolean(0, true);
    print(liste.stringify());
}
```
