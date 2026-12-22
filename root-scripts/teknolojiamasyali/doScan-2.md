# teknolojiamasyali.js — doScan() (satır 305)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doScan.md)

```javascript
    for (var f = 0; f < found.length; f++) { if (found[f].kind === "device") nd++; else nr++; }

    // sonar halkası
    ring(s, p.x, p.y + 0.2, p.z, 1.2, 14, C_CYAN, 0);
    ring(s, p.x, p.y + 0.2, p.z, 2.4, 22, C_BLUE, 0.3);
    ps(s, "block.note.bit", p.x, p.y, p.z, 0.8, 1.8);
    ps(s, "block.note.bit", p.x, p.y, p.z, 0.8, 1.2);

    return "Tarama tamamlandı: " + nd + " cihaz, " + nr + " robot (" + R + " blok).";
}
```
