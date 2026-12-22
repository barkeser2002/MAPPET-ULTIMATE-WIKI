# sez.js — ayrac() (satır 165)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayrac(S, ctx, metin, renk) {
    tr(S, ctx, { text: "", extra: [{ text: "━━━━━━  ", color: "dark_red" }, { text: metin, color: renk || "red", bold: true }, { text: "  ━━━━━━", color: "dark_red" }] });
}
```
