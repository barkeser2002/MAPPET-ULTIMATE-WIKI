# IScriptServer.getHUDs

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetContent getHUDs()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Kayıtlı HUD sahnelerini yöneten nesneyi ([IMappetContent](../IMappetContent/index.md)) döndürür. HUD bir JS nesnesiyle yazılır ve `setupHUD` ile açılır.

- `Ortho: true`: morph ekrana sabitlenir
- `OrthoX`: 0 sol, 1 sağ kenar; `OrthoY`: 0 alt, 1 üst kenar
- `Scale`: piksel cinsinden boy; 1 yazılırsa morph görünmeyecek kadar küçük olur
- `Global`: 1 ise HUD'u başka oyuncular da görür

## Örnek

```javascript
function main(c)
{
    c.getServer().getHUDs().set("boss", {
        Morphs: [{
            Morph: {Name: "blockbuster.image", Texture: "minecraft:textures/items/diamond.png"},
            Ortho: true,
            OrthoX: 0.5,
            OrthoY: 0.2,
            Scale: [40, 40, 40]
        }]
    });
    c.getPlayer().setupHUD("boss");
}
```

Ayrıca bak: [Rehber: kalıcı HUD](../../rehberler/arayuz/hud.md)
