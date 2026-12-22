# INBTCompound.setString

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setString(String key, String value)
```

Anahtara metin yazar; anahtar yoksa ekler, varsa değiştirir.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setString("deger", "kule");
    c.getSubject().send(veri.stringify());
}
```
