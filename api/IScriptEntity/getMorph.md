# IScriptEntity.getMorph

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
AbstractMorph getMorph()
```

Varlığın morph'unu döndürür; morph yoksa `null`. Oyuncu ve NPC'lerde çalışır.

## Örnek

```javascript
function main(c)
{
    var hedef = c.getSubject().rayTrace(16).getEntity();

    // Bakılan varlığın görünümünü kopyala
    if (hedef && hedef.getMorph()) c.getSubject().setMorph(hedef.getMorph());
}
```

Ayrıca bak: [Morph ve görünüm](../../rehberler/morph/index.md)
