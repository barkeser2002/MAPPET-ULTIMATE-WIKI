# IMappetUIBuilder.item

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIStackComponent item()
UIStackComponent item(IScriptItemStack stack)
```

Eşya yuvası ekler ([UIStackComponent](../UIStackComponent/index.md)). `stack` ilk eşyadır.

Oyuncu envanterinden ya da arama listesinden istediği eşyayı seçebilir; değer yalnızca kopyadır, eşya envanterden düşmez. Yalnızca göstermek için `enabled(false)` ver.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.item(mappet.createItem("minecraft:diamond")).id("yuva").rxy(0.5, 0.5).wh(24, 24).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
