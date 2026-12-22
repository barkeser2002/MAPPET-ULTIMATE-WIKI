# IMappetUIBuilder.morph

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIMorphComponent morph(AbstractMorph morph)
UIMorphComponent morph(AbstractMorph morph, boolean editing)
```

Morph önizlemesi ekler ([UIMorphComponent](../UIMorphComponent/index.md)). `editing` doğruysa oyuncu morph seçebilir ve düzenleyebilir.

`blockbuster.` ile başlayan morph'lar Blockbuster ister. Morph bulunamazsa (`null`) ve bileşene `id` verildiyse ekran açılmaz.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var steve = mappet.createMorph('{Name:"blockbuster.fred"}');

    ui.morph(steve).rxy(0.5, 0.5).wh(120, 160).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Önizleme](../../rehberler/arayuz/onizleme.md)
