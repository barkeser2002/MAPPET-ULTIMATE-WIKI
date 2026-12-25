# IMappetTrigger.addMorph

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addMorph(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Oyuncuyu ya da NPC'yi bir morpha sokan adım ekler.

- `morph` (zorunlu): `mappet.createMorph(...)` sonucu ya da `Name` alanı olan NBT
- `target`: `"subject"` (varsayılan), `"object"`, `"player"`, `"npc"` ya da seçici

## Örnek

```javascript
function main(c)
{
    c.getServer().getSettings().getTrigger("player_login").addMorph({
        key: "kilik",
        morph: mappet.createMorph('{Name:"blockbuster.fred"}'),
        target: "player"
    });
}
```
