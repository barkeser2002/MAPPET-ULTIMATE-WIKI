# SuperDuyma.js — duymaAcKapa() (satır 53)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// AC / KAPA
// ============================================================================
function duymaAcKapa(p) {
    if (DUYMA.SAHIPLER.length > 0 && !sahipMi(p)) {
        p.send(TAG + "§cBu g\u00fcce sahip de\u011filsin.");
        return;
    }

    if (duymaAktifMi(p)) {
        depoYaz(p, "super_duyma", 2);
        p.send(TAG + "§cKapal\u0131.");
    } else {
        depoYaz(p, "super_duyma", 1);
        p.send(TAG + "§aA\u00e7\u0131k §7(" + DUYMA.MENZIL + " blok i\u00e7indeki konu\u015fmalar\u0131 duyars\u0131n)");
    }
}
```
