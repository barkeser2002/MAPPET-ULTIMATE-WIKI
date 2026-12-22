# enverisim.js — handler() (satır 36)

[← enverisim.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c) {
    var uiContext = c.getSubject().getUIContext();

    if (uiContext.getLast() === "close_btn") {
        c.getSubject().closeUI();
    }
}
```
