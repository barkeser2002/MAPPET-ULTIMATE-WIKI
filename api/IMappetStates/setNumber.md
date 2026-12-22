# IMappetStates.setNumber

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setNumber(String id, double value)
```

Sayı değeri yazar; state yoksa oluşturur.

## Örnek

```javascript
function main(c)
{
    c.getSubject().getStates().setNumber("para", 100);
}
```
