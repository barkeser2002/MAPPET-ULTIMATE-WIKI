# uzaytasi.js — etkilerKapat() (satır 1052)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function etkilerKapat(c, sahipAd)
{
    var D = depo();
    var n = 0;
    var i, ks;

    ks = anahtarlar(D.get("p"));

    for (i = 0; i < ks.length; i++)
    {
        if (sahipAd === null || lc(D.get("po").get(ks[i])) === lc(sahipAd)) { portalKapat(c, ks[i]); n++; }
    }

    ks = anahtarlar(D.get("ku"));

    for (i = 0; i < ks.length; i++)
    {
        if (sahipAd === null || lc(D.get("kuo").get(ks[i])) === lc(sahipAd)) { kuyuBitir(c, ks[i]); n++; }
    }

    ks = anahtarlar(D.get("kf"));

    for (i = 0; i < ks.length; i++)
    {
        if (sahipAd === null || lc(D.get("kfo").get(ks[i])) === lc(sahipAd)) { kafesBitir(c, ks[i]); n++; }
    }

    return n;
}
```
