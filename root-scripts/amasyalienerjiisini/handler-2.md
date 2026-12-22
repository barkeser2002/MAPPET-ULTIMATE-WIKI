# amasyalienerjiisini.js — handler() (satır 1468)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
                if (!kapat) toast(nav, "I\u015f\u0131n at\u0131lamad\u0131.", TH.orange);
            }
            else if (parts[1] === "clear") { isaretYaz(st, []); toast(nav, "Hedefler temizlendi."); }
            else if (parts[1] === "shield")
            {
                if (kalkanDurumu(st) === 1) kalkanKapat(c, p, "Enerji kalkan\u0131 kapat\u0131ld\u0131.");
                else if (!kalkanAc(c, p)) toast(nav, "Kalkan a\u00e7\u0131lamad\u0131.", TH.orange);
            }
        }

        saveNav(p, nav);

        if (kapat) p.closeUI();
        else show(c, p, nav);
    }
    catch (err) { hataGoster(c, "handler", err); }
}
```
