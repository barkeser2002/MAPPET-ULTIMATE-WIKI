# amasyalimentalhistory.js — olayEkle() (satır 285)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function olayEkle(c, ad, kat, yazi, konum)
{
    var k = KAT[kat];

    if (!k) return;

    var m = metaOku(c, ad);
    var akis = k.a;
    var ev = { t: simdi(), k: kat, m: temiz(yazi, 140) };

    if (konum) { ev.x = sayi(konum.x, 0); ev.y = sayi(konum.y, 0); ev.z = sayi(konum.z, 0); ev.d = Number(konum.d) || 0; }

    var st = SS(c);
    var n = m[akis];
    var anahtar = parcaAnahtar(ad, akis, n);
    var arr = jparse(st.getString(anahtar), []);

    arr.push(ev);
    st.setString(anahtar, JSON.stringify(arr));

    if (arr.length >= PARCA)
    {
        m[akis] = n + 1;

        var tutulan = Math.ceil((akis === "o" ? AYAR.onemliKap : AYAR.rutinKap) / PARCA);
        var eski = m[akis] - tutulan - 1;

        if (eski >= 0) st.reset(parcaAnahtar(ad, akis, eski));
    }

    m.son = ev.t;
    m.say[kat] = (Number(m.say[kat]) || 0) + 1;
    metaYaz(c, ad, m);

    return ev;
}
```
