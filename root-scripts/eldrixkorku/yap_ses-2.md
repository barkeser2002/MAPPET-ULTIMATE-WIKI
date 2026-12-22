# eldrixkorku.js — yap_ses() (satır 1235)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yap_ses.md)

```javascript
        var aci = aci0, mes = mes0;

        if (hareket === HR_YAKLASAN) mes = lerp(mes0, 1.2, t);
        else if (hareket === HR_UZAKLASAN) mes = lerp(mes0, mes0 * 2.5 + 4, t);
        else if (hareket === HR_DONEN) aci = aci0 + t * Math.PI * 2;

        hh.playSound(id, Number(pp.x) + Math.cos(aci) * mes, Number(pp.y) + dy + yEk, Number(pp.z) + Math.sin(aci) * mes, seviye, perde);

        return true;
    });

    return "Ses → " + ad + " (" + kisalt(kalp ? "kalp atışı" : id, 24) + ")";
}
```
