# doom.js — baslat() (satır 1116)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function baslat(c, p)
{
    var r = rtAl(p);

    r.ad = isimAl(p);
    r.jeton = Math.floor(Math.random() * 1000000000) + 1;
    r.nabiz = Date.now();
    r.hata = 0;
    r.olu = false;

    try
    {
        var st = p.getStates();

        st.setNumber("doom_acik", 1);
        st.setNumber("doom_jeton", r.jeton);
    }
    catch (err) {}

    try { ucusArtigi(c, p); } catch (e2) {}

    botSupur(p, r);
    tusBypass(p, true);
    sesYukle();
    morphGiy(p);
    r.pozAd = "";
    r.animDurus = "";
    animOynat(p, r, "giris");
    hudAc(p, r);
    cubukAc(p, r);
    cekirdek(c, p, r.id, r.jeton);

    return r;
}
```
