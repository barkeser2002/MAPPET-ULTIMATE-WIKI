# INBTCompound.setBoolean

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setBoolean(String key, boolean value)
```

Anahtara doğru/yanlış değer yazar; anahtar yoksa ekler, varsa değiştirir.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setBoolean("deger", true);
    c.getSubject().send(veri.stringify());
}
```
