# IScriptEntity.setMorph

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean setMorph(AbstractMorph morph)
```

Oyuncunun ya da Mappet NPC'sinin görünümünü değiştirir (Blockbuster aktöründe de çalışır). `null` oyuncuyu kendi görünümüne döndürür, NPC'yi ise görünmez bırakır.

Oyuncu ve NPC'de her zaman `true` döner; başka yaratıklarda etkisizdir ve `false` döner.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.setMorph(mappet.createMorph('{Name:"blockbuster.alex"}'));
    c.scheduleScript(200, function (c) { c.getSubject().setMorph(null); }); // 10 saniye
}
```

Ayrıca bak: [Morph ve görünüm](../../rehberler/morph/index.md)
