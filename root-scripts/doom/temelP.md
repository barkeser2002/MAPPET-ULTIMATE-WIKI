# doom.js — temelP() (satır 2005)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Temel "P:[x,y,z]" degerini okur
function temelP(metin)
{
    var m = /P:\[([-0-9.]+)f?,([-0-9.]+)f?,([-0-9.]+)f?\]/.exec(metin || "");

    return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [0, 0, 0];
}
```
