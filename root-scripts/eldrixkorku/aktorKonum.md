# eldrixkorku.js — aktorKonum() (satır 1000)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKT: GÖLGE (sahte varlık / klon / giydirme)
// ---------------------------------------------------
function aktorKonum(h, a, t, sn, hareket)
{
    var pos = h.getPosition();
    var aci = a.aci, mes = a.mes, dy = a.dy;

    if (hareket === HR_YAKLASAN) mes = lerp(a.mes, Math.min(a.mes, 1.6), t);
    else if (hareket === HR_UZAKLASAN) mes = lerp(a.mes, a.mes * 3 + 4, t);
    else if (hareket === HR_DONEN) aci = a.aci + sn * 0.9;
    else if (hareket === HR_TITREYEN)
    {
        mes = a.mes + (Math.random() - 0.5) * 0.4;
        dy = a.dy + (Math.random() - 0.5) * 0.3;
    }

    return {
        x: Number(pos.x) + Math.cos(aci) * mes,
        y: Number(pos.y) + dy,
        z: Number(pos.z) + Math.sin(aci) * mes,
        yer: a.yer
    };
}
```
