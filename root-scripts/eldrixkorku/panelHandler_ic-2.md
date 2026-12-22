# eldrixkorku.js — panelHandler_ic() (satır 3652)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](panelHandler_ic.md) · [sonraki](panelHandler_ic-3.md)

```javascript
        if (ac !== null) ac.label(aciklama(tab, d));
    }
    else if (last.indexOf("c_") === 0)
    {
        var kt = kontrolBul(sp, last.substring(2));

        if (kt !== null && kt.t === "sec")
        {
            var idx = (Math.round(say(d[kt.k], kt.v)) + 1) % kt.o.length;

            d[kt.k] = idx;

            if (tab === "mesaj" && kt.k === "hazir")
            {
                d.mesaj = HAZIR_MESAJLAR[idx];
                yeniden = true;
            }
            else
            {
                var cb = ctx.get(last);

                if (cb !== null) cb.label(secimMetni(sp, kt, idx));
            }
        }
    }
    else if (last === "uygula" || last === "g_oynat")
    {
        mesaj = uygula(c, p, cfg);
    }
    else if (last === "kuyruk_ekle")
    {
        if (tab === "gosteri" || tab === "skin") mesaj = S + "cBu sekmeden kuyruğa eylem eklenmez.";
        else
        {
            var k = kuyrukOku(p);

            if (k.length >= 60) mesaj = S + "cKuyruk dolu (en fazla 60 eylem).";
            else
            {
                var ey = eylemOlustur(cfg, tab);

                k.push(ey);
                kuyrukYaz(p, k);
                mesaj = S + "aKuyruğa eklendi " + S + "f(" + k.length + "): " + kisalt(ozetle(ey), 28);
            }
        }
    }
    else if (last === "durdur")
    {
        durdurHepsi(c, true);
        mesaj = S + "eTüm halüsinasyonlar durduruldu.";
    }
    else if (last === "kapat")
    {
        cfgYaz(p, cfg);
        p.closeUI();

        return;
    }
    else if (last.indexOf("g_") === 0)
    {
        var r = gosteriIslem(c, p, cfg, d, last);
```
