# doom.js — hudNbt() (satır 779)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudNbt(metin, grafik)
{
    var t = mappet.createCompound();

    t.setString("Name", "label");
    t.setString("Label", metin);
    t.setInt("Max", CFG.hudGenislik);
    t.setFloat("AnchorX", 0);
    t.setFloat("AnchorY", 0);
    t.setInt("Color", 0xffffff);
    t.setBoolean("Shadow", true);
    t.setFloat("ShadowX", 1);
    t.setFloat("ShadowY", 1);
    t.setInt("ShadowColor", 0);
    t.setBoolean("Lighting", false);
    t.setInt("Background", (grafik ? CFG.hudZeminGrafik : CFG.hudZemin) | 0);
    t.setFloat("Offset", 4);

    return t;
}
```
