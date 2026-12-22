# IScriptEntity.executeRepeatingCommand

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void executeRepeatingCommand(String command, int frequency)
```

Yaratık ya da NPC adına, `frequency` tick'te bir komut çalıştırır. Oyuncuda etkisizdir; oyuncu için `scheduleScript` döngüsü kur.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc) npc.executeRepeatingCommand("/particle heart ~ ~2 ~ 0.2 0.2 0.2 1", 20);
}
```
