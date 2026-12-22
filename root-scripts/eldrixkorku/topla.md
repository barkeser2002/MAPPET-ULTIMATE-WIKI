# eldrixkorku.js — topla() (satır 3359)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](topla-2.md)

```javascript
// Arayüzdeki güncel değerleri taslağa işler
function topla(cfg, tab, sp, d, data)
{
    var i;

    if (data.has("hedef_liste")) cfg.hedef = hedefKodu(String(data.getString("hedef_liste")));

    if (sp.liste && data.has("l_" + tab)) d[sp.liste.k] = String(data.getString("l_" + tab));

    if (sp.yazilar)
    {
        for (i = 0; i < sp.yazilar.length; i++)
        {
            if (data.has("y_" + sp.yazilar[i].k)) d[sp.yazilar[i].k] = String(data.getString("y_" + sp.yazilar[i].k));
        }
    }

    if (tab === "golge" && data.has("mp_picker"))
    {
        try
        {
            var ms = String(data.getCompound("mp_picker").stringify());

            if (ms.length > 5 && ms.charAt(0) === "{" && !pickerBosMu(ms)) d.picker = ms;
        }
        catch (e5) {}
    }

    for (i = 0; i < sp.kont.length; i++)
    {
        var kt = sp.kont[i];
        var id = "c_" + kt.k;

        if (!data.has(id)) continue;

        if (kt.t === "sayi")
        {
            var v = Number(data.getDouble(id));

            d[kt.k] = kt.tam ? Math.round(v) : Math.round(v * 1000) / 1000;
        }
        else if (kt.t === "ack") d[kt.k] = (data.getBoolean(id) === true);
        else if (kt.t === "yazi") d[kt.k] = String(data.getString(id));
    }

    if (tab === "gosteri")
    {
        if (data.has("y_kayit_ad")) d.kayit_ad = String(data.getString("y_kayit_ad"));

        if (data.has("l_kuyruk"))
        {
            var m = parseInt(String(data.getString("l_kuyruk")), 10);

            if (!isNaN(m)) d.ksec = m - 1;
        }
    }

    if (tab === "skin")
    {
        var alanlar = ["skin_ad", "skin_deger", "show_skin", "show_dost"];
```
