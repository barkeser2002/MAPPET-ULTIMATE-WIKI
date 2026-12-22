# sonsuzlukeldiveni.js — handler() (satır 1649)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
                return;
            }
        }
        else if (parts[0] === "gb")
        {
            if (!yetkili(p)) toast(nav, "Yetkin yok.", TH.red);
            else if (parts[1] === "all")
            {
                var n = geriGetirHepsi(c);

                toast(nav, n + " ki\u015fi geri getirildi.");

                if (n > 0) baslikHerkese(oyuncular(c), SS + "a" + SS + "l\u2600 GER\u0130 D\u00d6N\u00dc\u015e", SS + "7Evren yeniden bir b\u00fct\u00fcn...", 10, 70, 25);
            }
            else { geriGetirKisi(c, parts[1]); toast(nav, "Geri getirildi."); }
        }
        else if (parts[0] === "set") { if (yetkili(p)) st.setNumber("ts.s." + parts[1], Number(parts[2])); }
        else if (parts[0] === "tg")
        {
            if (yetkili(p))
            {
                var key = "ts.s." + parts[1];

                st.setNumber(key, num(st, key, parts[1] === "mob" || parts[1] === "sky" ? 1 : 0) === 1 ? 0 : 1);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
