# INBTList.setFloat

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setFloat(int index, float value)
```

Verilen sıradaki öğeyi ondalık sayı (32 bit) ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addFloat` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addFloat(0.5);
    liste.setFloat(0, 0.5);
    print(liste.stringify());
}
```
