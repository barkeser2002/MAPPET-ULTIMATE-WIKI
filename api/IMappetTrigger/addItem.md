# IMappetTrigger.addItem

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addItem(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Eşya alan ya da veren adım ekler.

- `item` (zorunlu): eşya kimliği ya da [IScriptItemStack](../IScriptItemStack/index.md)
- `count`: 1 ile 64 arası
- `mode`: `"take"` (varsayılan) alır, `"give"` verir
- `ignoreNbt`: `true` (varsayılan) ise alırken NBT'ye bakmaz
- `target`: `"subject"` (varsayılan), `"object"`, `"player"` ya da `"@p[r=10]"` gibi bir seçici; hedef oyuncu olmalı

Hedef oyuncu değilse ya da alınacak eşya onda yoksa tetik iptal olur. Verilen eşya envantere sığmazsa yere düşer.

## Örnek

```javascript
function main(c)
{
    c.getServer().getSettings().getTrigger("player_respawn").addItem({
        key: "ekmek",
        item: "minecraft:bread",
        count: 3,
        mode: "give"
    });
}
```
