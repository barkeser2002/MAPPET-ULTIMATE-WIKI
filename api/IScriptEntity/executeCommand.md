# IScriptEntity.executeCommand

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void executeCommand(String command)
```

Komutu bu varlık çalıştırıyormuş gibi yürütür: `@s` ve `~ ~ ~` ona göre çözülür. Oyuncuda oyuncunun kendi yetkisi geçerlidir; yetki gereken komut için `c.executeCommand` kullan.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    // NPC'nin olduğu yerde çalışır
    if (npc && npc.isNPC()) npc.executeCommand("/particle heart ~ ~2 ~ 0.3 0.3 0.3 0 10");
}
```
