# IScriptEntity.damageAs

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void damageAs(IScriptEntity entity, float health)
```

Hasarı, saldıran `entity` imiş gibi verir: NPC'ler ona döner, öldürme ona yazılır. Saldıran canlı bir varlık olmalıdır.

Hasar alan varlık yarım saniye kadar dokunulmaz kalır; hızlı tekrarlarda bazı vuruşlar işlemez.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var hedef = s.rayTrace(5).getEntity();

    if (hedef) hedef.damageAs(s, 6);
}
```

Ayrıca bak: [Hasar verme](../../rehberler/hasar/hasar-verme.md)
