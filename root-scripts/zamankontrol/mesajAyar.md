# zamankontrol.js — mesajAyar() (satır 401)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesajAyar(durumlar, m)
{
    var tk = "ui_" + m.key + "_text";
    var rk = "ui_" + m.key + "_renk";

    return { text: durumlar.has(tk) ? String(durumlar.getString(tk)) : m.text, renk: durumlar.has(rk) ? String(durumlar.getString(rk)) : m.renk };
}
```
