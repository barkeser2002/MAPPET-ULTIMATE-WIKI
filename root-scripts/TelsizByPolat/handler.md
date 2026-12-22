# TelsizByPolat.js — handler() (satır 602)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
function handler(c)
{
    var p = c.getSubject();

    if (!p)
    {
        return;
    }

    var ctx = p.getUIContext();

    if (!ctx)
    {
        return;
    }

    if (ctx.isClosed())
    {
        p.getStates().setNumber("wp_acik", 0);
        return;
    }

    var son = String(ctx.getLast());

    try
    {
        if (son === "numara_ok")        { numaraOnayla(c, p, ctx); }
        else if (son === "ana_yaz")     { kimeEkraniAc(c, p); }
        else if (son === "numara_degis") { numaraEkraniAc(c, p); }
        else if (son === "kime_ok")     { kimeOnayla(c, p, ctx); }
        else if (son === "geri_ana")
        {
            p.getStates().setNumber("wp_acik", 0);
            anaEkranAc(c, p);
        }
        else if (son === "gizle")       { gizleDegistir(c, p, ctx); }
        else if (son === "sohbetlerim") { sohbetlerimAc(c, p); }
        else if (son.indexOf("sohbet_") === 0)
        {
            ozelSohbetAc(c, p, son.substring(7));
        }
        else if (son === "gonder")      { mesajGonder(c, p, ctx); }
        else if (son === "grup_olustur") { grupOlusturAc(c, p); }
        else if (son === "grup_onayla") { grupTaslagaEkle(c, p, ctx); }
        else if (son === "grup_kur")    { grupKur(c, p, ctx); }
        else if (son === "grup_gir")
        {
            var liste = gruplarim(c, p.getName());

            if (liste.length === 1)
            {
                grupSohbetAc(c, p, liste[0]);
            }
            else if (liste.length > 1)
            {
                grupSecAc(c, p);
            }
        }
        else if (son.indexOf("gec_") === 0)
        {
            var gid = son.substring(4);
```
