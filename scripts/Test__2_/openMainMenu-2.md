# Test (2).js — openMainMenu() (satır 68)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openMainMenu.md)

```javascript
    } else {
        for (var i = 0; i < lockedNames.length && i < 8; i++) {
            var name = lockedNames[i];
            ui.button("\u00a7f" + name).id("victim_" + name)
                .x(12 + (i % 2) * 150).y(108 + Math.floor(i / 2) * 24)
                .wh(138, 20).anchor(0, 0);
        }
    }

    ui.label("\u00a78Tuzak: " + s.traps.length + "  |  Kilit: " + lockedNames.length)
        .x(12).y(218).wh(260, 12).anchor(0, 0).labelAnchor(0, 0.5);

    p.openUI(ui, true);
}
```
