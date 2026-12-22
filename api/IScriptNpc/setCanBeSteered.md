# IScriptNpc.setCanBeSteered

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setCanBeSteered(boolean enabled)
```

Binicinin NPC'yi yönlendirebilmesini açar ya da kapatır. Açıkken NPC'ye sağ tıklayan oyuncu kendiliğinden biner.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (!npc || !npc.isNPC()) return;

    npc.setCanBeSteered(true);
    npc.setJumpPower(0.8);
    c.getSubject().mount(npc);
}
```
