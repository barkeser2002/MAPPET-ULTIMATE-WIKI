# HasarAlmamaPolat.js — kacisYonleri() (satır 365)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kaçış yönleri, öncelik sırasıyla: mermiden uzağa, olmazsa diğer taraf
function kacisYonleri(tehdit, ilkYon)
{
    var hl = Math.sqrt(tehdit.cx * tehdit.cx + tehdit.cz * tehdit.cz);

    if (hl > 0.2)
    {
        // Mermi bir yanımdan geçecek: karşı yana kaç
        return [[-tehdit.cx / hl, -tehdit.cz / hl], [tehdit.cx / hl, tehdit.cz / hl]];
    }

    // Tam üstüme geliyor: mermi yönüne dik kaç (sağ/sol dönüşümlü)
    var vl = Math.sqrt(tehdit.mx * tehdit.mx + tehdit.mz * tehdit.mz);
    var nx = 1, nz = 0;

    if (vl > 0.05)
    {
        nx = -tehdit.mz / vl;
        nz = tehdit.mx / vl;
    }

    return ilkYon > 0 ? [[nx, nz], [-nx, -nz]] : [[-nx, -nz], [nx, nz]];
}
```
