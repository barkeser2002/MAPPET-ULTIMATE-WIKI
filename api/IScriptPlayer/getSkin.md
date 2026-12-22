# IScriptPlayer.getSkin

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getSkin()
```

Oyuncu skin'inin kaynak adresini döndürür (`minecraft:skins/...`). Morph'ta doku olarak kullanılır.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();
    var ikiz = mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + p.getSkin() + '"}');

    p.displayMorph(ikiz, 100, 2, 0, 0);
}
```

Ayrıca bak: [Morph ve görünüm](../../rehberler/morph/index.md)
