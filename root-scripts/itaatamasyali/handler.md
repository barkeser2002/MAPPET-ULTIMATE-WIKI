# itaatamasyali.js — handler() (satır 1159)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
function handler(c)
{
    try
    {
        A = ayarOku(c);

        var p = c.getSubject();

        if (!p) return;

        if (!yetkiliMi(p)) return;

        var ctx = p.getUIContext();

        if (!ctx || ctx.isClosed()) return;

        var id = String(ctx.getLast());

        if (id === "" || id === "null" || id === "undefined") return;

        var st = srv(c);
        var nav = getNav(p);
        var parts = id.split(":");

        if (parts[0] === "tab") nav.tab = parts[1];
        else if (parts[0] === "set") st.setNumber("itaat.s." + parts[1], Number(parts[2]));
        else if (parts[0] === "tg")
        {
            var key = "itaat.s." + parts[1];
            var def = parts[1] === "govde" ? (GOVDE_EGIL ? 1 : 0) : (parts[1] === "kilit" ? (HAREKET_KILIDI ? 1 : 0) : (parts[1] === "efekt" ? (EFEKTLER ? 1 : 0) : (HEDEFE_BILDIR ? 1 : 0)));

            st.setNumber(key, sn(st, key, def) === 1 ? 0 : 1);
        }
        else if (parts[0] === "do")
        {
            if (parts[1] === "bak")
            {
                var r = bakilaniDegistir(c, p);

                if (r.hata && r.hata.length > 0) toast(nav, r.hata, TH.red);
                else if (r.sessiz) toast(nav, "\u00c7ok h\u0131zl\u0131 bast\u0131n.", TH.orange);
                else toast(nav, r.ad + (r.egik ? " e\u011fdirildi." : " kald\u0131r\u0131l\u0131yor."));
            }
            else if (parts[1] === "hepsi")
            {
                var n = hepsiniKaldir(c);
```
