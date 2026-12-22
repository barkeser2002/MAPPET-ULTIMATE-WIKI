# spawn.js — handler() (satır 1534)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
                if (ok) kapat = true;
                else toast(nav, "G\u00fc\u00e7 kullan\u0131lamad\u0131 (eylem \u00e7ubu\u011funa bak).", TH.orange);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
