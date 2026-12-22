# trol.js — titleGonder() (satır 216)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function titleGonder(c, ad, baslik, renk, altBaslik, altRenk)
{
    c.executeCommand("/title " + ad + " times 10 60 20");

    if (altBaslik)
    {
        c.executeCommand("/title " + ad + " subtitle {\"text\":\"" + jsonKac(altBaslik) + "\",\"color\":\"" + (altRenk || "white") + "\"}");
    }

    c.executeCommand("/title " + ad + " title {\"text\":\"" + jsonKac(baslik) + "\",\"color\":\"" + renk + "\"}");
}
```
