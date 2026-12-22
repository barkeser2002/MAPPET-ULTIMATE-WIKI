# zihintasi.js — handler() (satır 1551)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](handler-2.md)

```javascript
                    tutYaz(p, k2);
                }
                else
                {
                    var n = hepsiniBirak(c, p, true);

                    toast(nav, n > 0 ? n + " zihin serbest." : "B\u0131rak\u0131lacak bir \u015fey yok.");
                }
            }
            else if (parts[1] === "relall") hepsiniBirak(c, p, true);
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
