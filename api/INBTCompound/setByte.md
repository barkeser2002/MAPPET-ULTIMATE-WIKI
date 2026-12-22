# INBTCompound.setByte

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setByte(String key, byte value)
```

Anahtara 8 bit tam sayı (-128..127) yazar; anahtar yoksa ekler, varsa değiştirir. Mappet ve oyun verisinde tür önemlidir: oyun `byte` bekliyorsa bu yöntemi kullan.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setByte("deger", 1);
    c.getSubject().send(veri.stringify());
}
```
