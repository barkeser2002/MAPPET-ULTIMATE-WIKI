# IScriptEntity.observe

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void observe(IScriptEntity entity)
```

Yaratık ya da NPC'nin sürekli verilen varlığa bakmasını sağlar. `null` bakmayı bırakır. Oyuncuda etkisizdir.

Hedef değiştirmeden önce `observe(null)` çağır; yoksa varlık eski ve yeni hedefe dönüşümlü bakar.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (!npc || npc.isPlayer()) return;

    npc.observe(null); // eski hedefi bırak
    npc.observe(c.getSubject());
}
```
