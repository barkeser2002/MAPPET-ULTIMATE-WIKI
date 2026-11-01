# satranc.js — hamleYap() (satır 231)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function hamleYap(tahta, den, e)
{
    var kopya = tahta.slice(0);
    kopya[e] = kopya[den];
    kopya[den] = "";
    // piyon terfisi
    if (kopya[e] === "BP" && row(e) === 0) kopya[e] = "BV";
    if (kopya[e] === "SP" && row(e) === 7) kopya[e] = "SV";
    return kopya;
}
```
