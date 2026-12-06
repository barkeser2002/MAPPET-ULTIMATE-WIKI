# codemanskilltree.js — canAyarla() (satır 531)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedef: morph yoksa max can = taban + ek (modifier); morph varsa morph HP = taban + ek.
function canAyarla(p, ek) {
    var m = null;
    try { m = p.getMorph(); } catch (e0) {}
    if (!m) { modAyarla(p, "generic.maxHealth", ek); return; }

    var st = p.getStates(), tag = morphEtiket(m), hp = morphHpOku(m, tag);
    var taban = sNum(st, ST.mTaban, 0), eskiEk = sNum(st, ST.mEk, -1);
    var baz = (taban > 0 && eskiEk >= 0 && hp === taban + eskiEk) ? taban : hp;
    var hedef = baz + ek;
    if (hp !== hedef && !(tag && morphHpYaz(p, tag, hedef))) {
        // morph yeniden yazilamadi: modifier ile tamamla
        modAyarla(p, "generic.maxHealth", ek);
        return;
    }
    stSayiYaz(st, ST.mTaban, baz);
    stSayiYaz(st, ST.mEk, ek);
    // Morph cani kapaliysa (Metamorph ayari) ya da baska bir sey tabani degistirdiyse
    // eksik kalan kismi modifier ile tamamla.
    try {
        var mod = Number(p.getModifier("generic.maxHealth")) || 0;
        var tabanAttr = Number(p.getMaxHp()) - mod;
        var gerek = Math.round((hedef - tabanAttr) * 100) / 100;
        modAyarla(p, "generic.maxHealth", gerek > 0.5 ? gerek : 0);
    } catch (e1) {}
}
```
