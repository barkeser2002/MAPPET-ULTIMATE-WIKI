# IScriptEntityItem.setInfinitePickupDelay

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setInfinitePickupDelay()
```

Eşyayı hiç alınamaz yapar. Süs amaçlı, yerde dönen eşyalar için `setAge(-32768)` ile birlikte kullanılır.

## Örnek

```javascript
function main(c)
{
    var vitrin = c.getWorld().dropItemStack(mappet.createItem("minecraft:nether_star"), 100.5, 65, 200.5);

    if (vitrin)
    {
        vitrin.setInfinitePickupDelay();
        vitrin.setAge(-32768); // hiç kaybolmaz
    }
}
```
