# doom.js — herSeyiBirak() (satır 1180)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Surmekte olan her seyi keser. tam = true ise portal, lanet ve botlar da gider.
function herSeyiBirak(p, r, tam)
{
    var w = null;

    try { w = p.getWorld(); } catch (err) {}

    try { if (r.tk) tkBirak(p, r, w, false); } catch (e1) { r.tk = null; }
    try { if (r.kalkan) kalkanKapat(p, r); } catch (e2) { r.kalkan = false; }
    try { if (r.ucus) ucusKapat(p, r); } catch (e3) { r.ucus = false; }
    try { if (r.ulti) ultiBitir(r); } catch (e4) { r.ulti = null; }

    r.blast = null;
    r.bolt = false;
    r.isin = false;
    r.mermiler = [];
    r.anim = null;
    r.fx = [];
    donguHepsiDur(p, r);
    if (!tam) return;

    try { onarHepsi(r); } catch (e5) { r.kirik = []; }

    r.lanetler = [];
    r.portalA = null;
    r.portalB = null;
    r.bagisik = {};

    for (var i = 0; i < r.botlar.length; i++) botSil(w, r.botlar[i], true);

    r.botlar = [];
}
```
