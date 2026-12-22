# amasyalikoordinat.js — main() (satır 49)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GİRİŞ
// ---------------------------------------------------------------------
function main(c) {
    try {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) {
            return;
        }

        if (!isAllowed(p)) {
            p.send("§c§l[EXPOSING] §fBu gücü kullanma yetkin yok.");
            return;
        }

        openMenu(c);
    } catch (err) {
        report(c, "main", err);
    }
}
```
