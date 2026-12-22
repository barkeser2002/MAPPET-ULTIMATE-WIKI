# animasyonamasyali.js — paketiBaslat() (satır 1412)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](paketiBaslat-2.md)

```javascript
// ---------------------------------------------------
//  AÇ / KAPAT / TEST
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
            p.send("§c[Animasyon] Önce bir karaktere dönüşmelisin (morph), ya da morph okunamadı.");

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
        p.send("§e[Animasyon] Bu karakterin uzuv adları tanınmadı; animasyonlar görünmeyebilir. (Blockbuster alex/steve modeli önerilir.)");
    }
```
