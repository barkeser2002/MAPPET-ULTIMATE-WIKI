# athenastore.js — magazaHandler_ic() (satır 826)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](magazaHandler_ic-2.md)

```javascript
function magazaHandler_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;

    var last = String(ctx.getLast());
    var st = p.getStates();
    var msg = null;
    var yeniden = true;
    var kat = metinOku(st, ST_KAT);

    if (kat === "") kat = "tum";

    if (last.indexOf("u_") === 0)
    {
        var u = urunBul(last.substring(2));

        if (u !== null)
        {
            st.setString(ST_SEC, u.id);
            st.setNumber(ST_MOD, 0);
        }
    }
    else if (last === "k_tum" || last === "k_aks" || last === "k_buyuk" || last === "k_fav")
    {
        var yeni = last === "k_tum" ? "tum" : (last === "k_aks" ? "Aksesuar" : (last === "k_buyuk" ? "Büyük Model" : "fav"));

        st.setString(ST_KAT, yeni);
        st.setNumber(ST_SAYFA, 0);
        st.setNumber(ST_MOD, 0);
    }
    else if (last === "onceki" || last === "sonraki")
    {
        var liste = urunListesi(p, kat);

        if (liste.length > 0)
        {
            var mevcut = metinOku(st, ST_SEC);
            var idx = 0;

            for (var i = 0; i < liste.length; i++)
            {
                if (liste[i].id === mevcut) idx = i;
            }
```
