# IScriptEntity.setMaxHp

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setMaxHp(float hp)
```

En yüksek canı değiştirir (20 = 10 kalp). Şimdiki can kendiliğinden dolmaz; ardından `setHp` çağır.

Mappet NPC'sinde, NPC yeniden yüklenince ya da durumu değişince paneldeki değere döner.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.setMaxHp(40);
    s.setHp(40);
}
```
