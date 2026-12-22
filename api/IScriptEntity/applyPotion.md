# IScriptEntity.applyPotion

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void applyPotion(Potion potion, int duration, int amplifier, boolean particles)
```

İksir etkisi verir (yalnızca canlılara).

- `potion`: `mappet.getPotion("speed")`
- `duration`: süre, tick (200 = 10 saniye)
- `amplifier`: 0 seviye I, 1 seviye II
- `particles`: parçacıklar görünsün mü

## Örnek

```javascript
function main(c)
{
    c.getSubject().applyPotion(mappet.getPotion("regeneration"), 100, 1, false);
}
```

Ayrıca bak: [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
