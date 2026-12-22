# amasyalisakinelleme.js — main() (satır 75)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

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
            p.send("§e§l[SARI GÖZLER] §fBu gücü kullanma yetkin yok.");
            return;
        }

        ensureLoop(c);
        openMenu(c);
    } catch (err) {
        report(c, "main", err);
    }
}
```
