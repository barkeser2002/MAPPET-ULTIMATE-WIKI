# doom.js — secimHudGuncelle() (satır 2504)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function secimHudGuncelle(p, r, zorla)
{
    if (!r.secimAcik) return;

    var metin = secimMetin(p, r);

    if (!zorla && metin === r.secimSon) return;

    r.secimSon = metin;

    var snbt = '{Name:"label",Label:' + snbtYazi(metin) + ',Max:220,AnchorX:0.5f,AnchorY:0.0f,Color:16777215,Shadow:1b,ShadowX:1.0f,' +
        'ShadowY:1.0f,ShadowColor:0,Lighting:0b,Background:-1341645806,Offset:3.0f}';

    try { p.changeHUDMorph(CFG.secimSahne, 0, mappet.createCompound(snbt)); } catch (err) { r.secimAcik = false; }
}
```
