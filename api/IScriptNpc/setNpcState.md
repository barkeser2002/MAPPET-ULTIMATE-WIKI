# IScriptNpc.setNpcState

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setNpcState(String stateId)
```

NPC'yi panelde tanımlı başka bir duruma geçirir; görünüm, hız ve can o duruma göre değişir. Ad bulunamazsa `default` durumu kullanılır.

NPC'nin `getStates()` verileri ve scriptle değiştirilen ayarları silinir, paneldeki değerler gelir.

## Örnek

```javascript
function main(c)
{
    var npc = c.getSubject();

    if (npc.isNPC() && npc.getHp() < npc.getMaxHp() / 2) npc.setNpcState("ofkeli");
}
```
