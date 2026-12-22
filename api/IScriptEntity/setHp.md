# IScriptEntity.setHp

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setHp(float hp)
```

Canı ayarlar; en yüksek candan büyük değer kırpılır. Hasar sesi çıkmaz; canı düşürülen oyuncunun yalnızca kendi ekranı kısa süre sarsılır.

0 verme: ölüm olayı ve eşya düşmesi çalışmaz, oyuncunun envanteri kaybolur; öldürmek için `kill` kullan.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.setHp(s.getMaxHp()); // tam iyileştir
}
```
