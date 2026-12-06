# codemanmorph.js — onizlemeAyarla() (satır 206)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function onizlemeAyarla(comp, t) {
    if (!comp) return;
    var aci = ACI_AYARLARI[t.aci];
    try { comp.morph(skinMorph(t.skin, t.cinsiyet)); } catch (e) {}
    comp.position(0, 1.12, 0).rotation(0, aci.rotY).distance(aci.dist).fov(aci.fov);
}
```
