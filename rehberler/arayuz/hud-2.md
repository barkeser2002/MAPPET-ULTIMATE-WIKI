# Rehber: Kalıcı HUD gösterme

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](hud.md) · [sonraki](hud-3.md)

HUD ile menü arasındaki fark:

- HUD girdi almaz; yalnızca gösterir. Tuş ve tıklama için menü ([createUI](ilk-menu.md)) gerekir.
- HUD oyuncu hareket ederken ekranda kalır; menü fareyi yakalar.
- Kısa süreli bilgi için HUD yerine aksiyon çubuğu yeterlidir, bkz. [mesaj gönderme](../temeller/mesaj-gonderme.md).

`setupHUD` ile açılan HUD oyuncunun verisinde saklanır; oyuncu çıkıp yeniden girince kendiliğinden geri gelir. Göstergenin değerini girişte tazelemek istersen scripti `player_login` tetikleyicisine de bağla; `codemanskilltree.js` girişte ve yeniden doğuşta böyle yapar.

## HUD'u scriptle kaydetme

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

[`server.getHUDs()`](../../api/IScriptServer/getHUDs.md) HUD sahnelerini verir. Sahne bir JS nesnesiyle yazılır; ekrana sabit morph için `Ortho: true` kullanılır.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    c.getServer().getHUDs().set("boss", {
        Morphs: [{
            Morph: {Name: "blockbuster.image", Texture: "minecraft:textures/items/diamond.png"},
            Ortho: true,
            OrthoX: 0.5,
            OrthoY: 0.2,
            Scale: [40, 40, 40]
        }]
    });

    p.setupHUD("boss");
}
```

| Alan | Anlamı |
| --- | --- |
| `Morphs` | Sahnedeki morph'lar; `changeHUDMorph` sırası bu listenin sırasıdır |
| `Morph` | Morph'un NBT'si; `Name` zorunludur |
| `Ortho` | `true` ise morph ekrana sabit durur |
| `OrthoX` | 0 sol kenar, 0.5 orta, 1 sağ kenar |
| `OrthoY` | 0 **alt** kenar, 1 **üst** kenar |
| `Scale` | Piksel cinsinden boy, üç eksen için ayrı: `[40, 40, 40]` |
| `Global` | `true` ise HUD'u başka oyuncular da görür |
