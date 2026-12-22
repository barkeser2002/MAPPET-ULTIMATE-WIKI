# zihintasi.js — handler() (satır 1551)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](handler.md) · [sonraki](handler-3.md)

```javascript
                if (hd.err !== "") toast(nav, hd.err, TH.red);
                else if (enerjiOku(st) < 3) toast(nav, "Enerji yetersiz.", TH.red);
                else if (num(st, "zt_cd_ses", 0) > simdi()) toast(nav, "Zihin sesi \u015farj oluyor.", TH.orange);
                else
                {
                    enerjiYaz(st, enerjiOku(st) - 3);
                    st.setNumber("zt_cd_ses", simdi() + 1000);
                    sesGonder(c, p, hd.h, msg.substring(0, 80));
                    toast(nav, "Mesaj g\u00f6nderildi.");
                }
            }
        }
        else if (parts[0] === "go")
        {
            if (parts[1] === "use")
            {
                var ok = gucKullan(c, p, ayarOku(st).sel);
                var id2 = GUCLER[ayarOku(st).sel].id;

                if (ok && id2 !== "okuma" && id2 !== "kalkan" && id2 !== "ses") kapat = true;
                else if (!ok) toast(nav, "G\u00fc\u00e7 kullan\u0131lamad\u0131 (sohbet/eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
            else if (parts[1] === "next")
            {
                st.setNumber("zt_sel", (ayarOku(st).sel + 1) % GUCLER.length);
            }
            else if (parts[1] === "rel")
            {
                if (parts.length > 2)
                {
                    var l = tutOku(p), k2 = [];

                    for (var j = 0; j < l.length; j++)
                    {
                        if (l[j].u === parts[2]) hedefSerbest(c, p, l[j], true);
                        else k2.push(l[j]);
                    }
```
