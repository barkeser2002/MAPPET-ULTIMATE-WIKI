# IstanbulBeyefendisi.js — paketiBaslat() (satır 1355)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](paketiBaslat-2.md)

```javascript
// ---------------------------------------------------
//  AC / KAPAT / TEST
// ---------------------------------------------------
function paketiBaslat(c, p, test)
{
    var st = p.getStates();
    var kalan = String(st.getString(K_ORIJ));

    if (kalan === "null" || kalan === "undefined") kalan = "";

    if (kalan !== "") morphUygula(p, kalan);

    var metin = morphMetni(p);
    var yedek = false;

    if (metin === null)
    {
        if (YEDEK_MORPH !== "")
        {
            metin = YEDEK_MORPH;
            yedek = true;
        }
        else
        {
            p.send("\u00a7c[Beyefendi] \u00d6nce bir karaktere d\u00f6n\u00fc\u015fmelisin (morph), ya da morph okunamad\u0131.");

            return;
        }
    }

    st.setString(K_ORIJ, yedek ? "" : metin);
    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());

    var d = yeniDurum(test);

    d.baz = tabanHazirla(metin);
    d.tabanImza = imza(metin);

    var bulunan = {};

    for (var i = 0; i < d.baz.limbler.length; i++) bulunan[d.baz.limbler[i].ad] = true;

    if (!bulunan.body && !bulunan.anchor && !bulunan.right_arm)
    {
        p.send("\u00a7e[Beyefendi] Bu karakterin uzuv adlar\u0131 tan\u0131nmad\u0131; animasyonlar g\u00f6r\u00fcnmeyebilir. (Blockbuster alex/steve modeli \u00f6nerilir.)");
    }
```
