# UIGraphicsComponent.image

[← UIGraphicsComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic image(String image, int textureWidth, int textureHeight)
Graphic image(String image, int textureWidth, int textureHeight, int primary)
Graphic image(String image, int x, int y, int w, int h)
Graphic image(String image, int x, int y, int w, int h, int textureWidth, int textureHeight)
Graphic image(String image, int x, int y, int w, int h, int textureWidth, int textureHeight, int primary)
```

Resim çizer. Adres bir doku yoludur (`minecraft:textures/...`); Blockbuster kuruluysa `https://` adresi de olabilir.

- `textureWidth`, `textureHeight`: resmin tamamının kaplayacağı boyut (piksel). Resmi kutuya sığdırmak için verme ya da `w`, `h` ile aynı ver; küçükse resim tekrarlanır, büyükse yalnızca sol üst parçası görünür
- `primary`: resmin üstüne çarpılan `0xAARRGGBB` rengi

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.image("minecraft:textures/items/diamond.png", 10, 10, 32, 32);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Resim ve ikon](../../rehberler/grafik/resim-ve-ikon.md) · [Graphic](../Graphic/index.md)
