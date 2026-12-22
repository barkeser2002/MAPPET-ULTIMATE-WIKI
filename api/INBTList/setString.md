# INBTList.setString

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setString(int index, String value)
```

Verilen sıradaki öğeyi metin ile değiştirir. Sıra listede var olmalıdır; yeni öğe için `addString` kullan.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addString("kule");
    liste.setString(0, "kule");
    print(liste.stringify());
}
```
