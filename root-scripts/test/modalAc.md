# test.js — modalAc() (satır 2303)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function modalAc(p, tur, id, ad) {
    ss(p, "pc_modal", tur);
    ss(p, "pc_modal_id", id || "");
    ss(p, "pc_modal_ad", ad || "");
    ss(p, "pc_start", 0);
    ss(p, "pc_bildirim", 0);
    ss(p, "pc_ctx", 0);
}
```
