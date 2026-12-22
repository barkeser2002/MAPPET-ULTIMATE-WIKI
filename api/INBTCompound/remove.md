# INBTCompound.remove

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void remove(String key)
```

Anahtarı ve değerini siler.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();
    var veri = esya.getData();

    veri.remove("ench");
    esya.setData(veri);
}
```
