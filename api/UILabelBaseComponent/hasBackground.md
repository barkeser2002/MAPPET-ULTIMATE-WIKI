# UILabelBaseComponent.hasBackground

[← UILabelBaseComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelBaseComponent hasBackground(boolean hasBackground)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Düğme, yazı kutusu ve ilerleme çubuğunun arka planını gösterir ya da gizler; çubukta boş kısmı gizler. Açık ekranda yalnızca ilerleme çubuğunda etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.progress(0.5).hasBackground(false).xy(20, 20).wh(120, 10);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: ilerleme çubuğu](../../yenilikler/script/ui-ilerleme-3.md)
