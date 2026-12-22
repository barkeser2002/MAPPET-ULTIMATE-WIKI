# soldierboy.js — handler() (satır 1879)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
                var h = cevrimici(c, parts[2]);

                if (h !== null && h !== undefined)
                {
                    var hs = h.getStates();

                    hs.setNumber("cv_v", num(hs, "cv_v", 0) === 1 ? 0 : 1);
                    toast(nav, num(hs, "cv_v", 0) === 1 ? "S\u00fcper olarak i\u015faretlendi." : "S\u00fcper i\u015fareti kald\u0131r\u0131ld\u0131.");
                }
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
