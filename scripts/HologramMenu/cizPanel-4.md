# HologramMenu.js — cizPanel() (satır 59)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](cizPanel-3.md) · [sonraki](cizPanel-5.md)

```javascript
    panel.rect(8+altW, altY, 2, altH, 0xff005a7a);
    panel.rect(8, altY+altH-2, altW, 2, 0xff005a7a);
    panel.text("SECURITY STATUS", 8+altW/2, altY+7, 0xff4ab8d8, 0.5, 0.0);
    panel.rect(18, altY+20, altW-20, 1, 0xff005a7a);
    panel.text("SHIELD:", 18, altY+26, 0xff2a7a9a, 0.0, 0.0);
    panel.text(kalkanAktif ? "ACTIVE" : "OFFLINE", 90, altY+26, kalkanAktif ? 0xff00ff88 : 0xffff4444, 0.0, 0.0);
    panel.text("SYSTEM:", 18, altY+42, 0xff2a7a9a, 0.0, 0.0);
    panel.text("ONLINE", 90, altY+42, 0xff00ff88, 0.0, 0.0);
    panel.text("CLEARANCE:", 18, altY+58, 0xff2a7a9a, 0.0, 0.0);
    panel.text("ALPHA-7", 90, altY+58, 0xffffcc00, 0.0, 0.0);

    // Orta — ENS Corp
    panel.rect(252, altY, altW, altH, 0xff030f1e);
    panel.rect(252, altY, altW, 2, 0xff005a7a);
    panel.rect(252, altY, 2, altH, 0xff005a7a);
    panel.rect(252+altW, altY, 2, altH, 0xff005a7a);
    panel.rect(252, altY+altH-2, altW, 2, 0xff005a7a);
    panel.text("ENS CORPORATION", 252+altW/2, altY+7, 0xff4ab8d8, 0.5, 0.0);
    panel.rect(262, altY+20, altW-20, 1, 0xff005a7a);
    panel.text("NANO-TECH & BIO-WEAPON DIVISION", 252+altW/2, altY+28, 0xff2a7a9a, 0.5, 0.0);
    panel.text("AUTHORIZED PERSONNEL ONLY", 252+altW/2, altY+44, 0xffff4444, 0.5, 0.0);
    panel.text("ALL ACTIVITIES MONITORED", 252+altW/2, altY+58, 0xff884400, 0.5, 0.0);

    // Sağ — Network Status
    panel.rect(494, altY, altW, altH, 0xff030f1e);
    panel.rect(494, altY, altW, 2, 0xff005a7a);
    panel.rect(494, altY, 2, altH, 0xff005a7a);
    panel.rect(494+altW, altY, 2, altH, 0xff005a7a);
    panel.rect(494, altY+altH-2, altW, 2, 0xff005a7a);
```
