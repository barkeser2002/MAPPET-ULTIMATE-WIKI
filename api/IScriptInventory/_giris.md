# IScriptInventory — giriş

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Envanter: oyuncunun envanteri, ender sandığı ya da dünyadaki bir sandık.

Nasıl alınır: `oyuncu.getInventory()`, `oyuncu.getEnderChest()`, `world.getInventory(x, y, z)`

```javascript
function main(c)
{
    // Get player's inventory
    if (c.getSubject().isPlayer())
    {
        var inventory = c.getSubject().getInventory();

        // Do something with player's inventory
    }

    // Get chest's inventory in the world
    if (c.getWorld().hasInventory(214, 4, 512))
    {
        var inventory = c.getWorld().getInventory(214, 4, 512);

        // Do something with chest's inventory
    }
}
```
