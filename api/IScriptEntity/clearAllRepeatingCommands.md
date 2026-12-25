# IScriptEntity.clearAllRepeatingCommands

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void clearAllRepeatingCommands()
```

Varlığın tekrarlanan komutlarının hepsini siler; hepsi hemen durur.

**Not:** Mappet 1.3.21'den eski sürümlerde yalnızca ilk eklenen komut hemen durur, ötekiler varlık yeniden yüklenene kadar sürer. Orada her birini `removeRepeatingCommand` ile durdur.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc) npc.clearAllRepeatingCommands();
}
```
