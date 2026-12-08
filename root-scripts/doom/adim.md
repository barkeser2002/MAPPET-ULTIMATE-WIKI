# doom.js — adim() (satır 1077)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function adim(c, p, r)
{
    r.t++;
    r.nabiz = Date.now();

    var w = p.getWorld();

    // Kirilan bloklarin onarimi oyuncu oluyken de surer
    calis("onar", onarAdim, c, p, r, w);

    // Olu oyuncu: her seyi birak, dogunca kaldigin yerden devam
    if (Number(p.getHp()) <= 0)
    {
        if (!r.olu)
        {
            r.olu = true;
            herSeyiBirak(p, r, false);
        }

        return;
    }

    if (r.olu)
    {
        r.olu = false;
        hudAc(p, r);
    }

    // Enerji yenilenmesi
    if (r.t - r.sonT > CFG.yenileBekleme && r.tech < CFG.techMax) r.tech = Math.min(CFG.techMax, r.tech + CFG.techYenile / 20);
    if (r.t - r.sonM > CFG.yenileBekleme && r.magic < CFG.magicMax) r.magic = Math.min(CFG.magicMax, r.magic + CFG.magicYenile / 20);

    calis("ucus", ucusAdim, c, p, r, w);
    calis("kalkan", kalkanAdim, c, p, r, w);
    calis("tk", tkAdim, c, p, r, w);
    calis("blast", blastAdim, c, p, r, w);
    calis("mermi", mermiAdim, c, p, r, w);
    calis("bolt", boltAdim, c, p, r, w);
    calis("isin", isinAdim, c, p, r, w);
    calis("portal", portalAdim, c, p, r, w);
    calis("lanet", lanetAdim, c, p, r, w);
    calis("ulti", ultiAdim, c, p, r, w);

    if (r.t % 10 === 0) calis("bot", botAdim, c, p, r, w);
    if (r.panel && r.t % 10 === 5) calis("panel", panelAdim, c, p, r, w);
    if (r.t % CFG.hudAralik === 0) hudGuncelle(p, r);
}
```
