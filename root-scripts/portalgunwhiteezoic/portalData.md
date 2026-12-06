# portalgunwhiteezoic.js — portalData() (satır 95)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalData(player) {
    var saved = mappet.get(portalKey(player));

    if (saved) return JSON.parse(String(saved));

    return {
        step: 0,
        pending: null,
        a: null,
        b: null,
        token: "",
        click: ""
    };
}
```
