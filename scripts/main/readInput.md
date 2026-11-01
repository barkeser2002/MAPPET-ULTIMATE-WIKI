# main.js — readInput() (satır 143)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function readInput(gui) {
    try {
        // Component id 100 = TextField
        var c = gui.getComponent(100);
        if (c && c.getText) return c.getText();
    } catch (e) {}
    return "";
}
```
