# itaatamasyali.js — handler() (satır 1159)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
                toast(nav, n + " ki\u015fi kald\u0131r\u0131l\u0131yor.");
            }
        }
        else if (parts[0] === "kal")
        {
            kisiKaldir(c, parts[1]);
            toast(nav, "Kald\u0131r\u0131l\u0131yor.");
        }

        saveNav(p, nav);
        A = ayarOku(c);
        panelAc(c, p, nav);
    }
    catch (err)
    {
        try { c.getSubject().send(SS + "c[Itaat panel hatas\u0131] " + SS + "f" + String(err && err.message ? err.message : err)); } catch (e2) {}
    }
}
```
