# IScriptFactory.getPotion

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Potion getPotion(String type)
```

İksir etkisini adıyla bulur; sonuç `applyPotion`, `hasPotion` ve `removePotion` çağrılarına verilir. Ad yanlışsa `null` döner.

## Örnek

```javascript
function main(c)
{
    var hiz = mappet.getPotion("speed");

    // 10 saniye, seviye II, parçacıksız
    c.getSubject().applyPotion(hiz, 200, 1, false);
}
```

Ayrıca bak: [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
