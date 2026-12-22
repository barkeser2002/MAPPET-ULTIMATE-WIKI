# INBTCompound.setLong

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setLong(String key, long value)
```

Anahtara 64 bit tam sayı yazar; anahtar yoksa ekler, varsa değiştirir. Mappet ve oyun verisinde tür önemlidir: oyun `long` bekliyorsa bu yöntemi kullan.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setLong("deger", 1700000);
    c.getSubject().send(veri.stringify());
}
```
