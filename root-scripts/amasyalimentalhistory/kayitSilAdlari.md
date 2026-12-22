# amasyalimentalhistory.js — kayitSilAdlari() (satır 2142)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function kayitSilAdlari(c, ad)
{
    var n = 0;
    var st = SS(c);
    var onekler = ["mh_eo_" + lc(ad) + "_", "mh_er_" + lc(ad) + "_", "mh_meta_" + lc(ad), "mh_ani_" + lc(ad)];
    var ks = Java.from(st.keys());

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        for (var j = 0; j < onekler.length; j++)
        {
            if (k.indexOf(onekler[j]) === 0 && (j >= 2 ? k === onekler[j] : true)) { st.reset(k); n++; break; }
        }
    }

    return n;
}
```
