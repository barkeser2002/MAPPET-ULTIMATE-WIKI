# codemanskilltree.js — ac() (satır 1636)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ac-2.md)

```javascript
        }
    }
    var ba = ui.button(dok ? "" : "AC").id("ac");
    konum(ba, L.acBtn.x, L.acBtn.y, L.acBtn.w, L.acBtn.h);
    ba.keybind(28, "ac", "Muhuru ac");
    if (dok) ba.noBackground();
    else {
        ba.hover("pulse").click("pulse");
        acButonuAyarla(ba, v);
    }

    var bk = ui.icon("close").id("kapat");
    konum(bk, L.W - 22, 5, 16, 16);

    p.openUI(ui, true);
    if (ilk) ortamSesi(p, true);
}
```
