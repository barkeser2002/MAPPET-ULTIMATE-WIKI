# spatial_interference.js — panelHandler_ic() (satır 1630)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](panelHandler_ic.md) · [sonraki](panelHandler_ic-3.md)

```javascript
        if (nz === null) msg = S + "cEn fazla " + MAKS_BOLGE + " bölge olabilir.";
        else
        {
            nav.sel = nz.id;
            nav.onay = "";
            bolgedenForm(nz, nav);
            nav.pg = Math.floor((veri.zonlar.length - 1) / 8);
            msg = S + "aBölge oluşturuldu: merkez = konumun";
        }
    }
    else if (last === "b_sil" && z !== null)
    {
        if (nav.onay !== "sil:" + z.id)
        {
            nav.onay = "sil:" + z.id;
            msg = S + "eSilmek için tekrar bas.";
        }
        else
        {
            veri.zonlar = veri.zonlar.filter(function (x) { return x.id !== z.id; });
            nav.sel = "";
            nav.onay = "";
            msg = S + "7Bölge silindi.";
        }
    }
    else if (last === "b_merkez" && z !== null)
    {
        var pos = p.getPosition();

        z.x = Math.round(Number(pos.x));
        z.y = Math.round(Number(pos.y));
        z.z = Math.round(Number(pos.z));
        z.dim = Number(p.getDimension());
        msg = S + "aMerkez güncellendi.";
    }
    else if (last === "b_sekil" && z !== null)
    {
        z.sek = (z.sek === "kutu") ? "kure" : "kutu";
    }
    else if (last === "b_sinir" && z !== null)
    {
        msg = sinirGoster(c, p, z.id);
    }
    else if (last === "b_test" && z !== null)
    {
        var zid = z.id;
```
