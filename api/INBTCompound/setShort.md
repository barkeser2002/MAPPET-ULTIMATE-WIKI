# INBTCompound.setShort

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setShort(String key, short value)
```

Anahtara 16 bit tam sayı yazar; anahtar yoksa ekler, varsa değiştirir. Mappet ve oyun verisinde tür önemlidir: oyun `short` bekliyorsa bu yöntemi kullan.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setShort("deger", 300);
    c.getSubject().send(veri.stringify());
}
```
