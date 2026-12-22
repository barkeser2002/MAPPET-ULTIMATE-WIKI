# INBTCompound.setFloat

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setFloat(String key, float value)
```

Anahtara ondalık sayı (32 bit) yazar; anahtar yoksa ekler, varsa değiştirir. Mappet ve oyun verisinde tür önemlidir: oyun `float` bekliyorsa bu yöntemi kullan.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();

    veri.setFloat("deger", 0.5);
    c.getSubject().send(veri.stringify());
}
```
