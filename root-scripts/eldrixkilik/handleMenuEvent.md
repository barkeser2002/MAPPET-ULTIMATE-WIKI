# eldrixkilik.js — handleMenuEvent() (satır 130)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleMenuEvent(c) {
    if (!isValidContext(c)) {
        return;
    }

    var p = c.getSubject();
    var uiContext = p.getUIContext();

    if (uiContext === null || uiContext === undefined) {
        return;
    }

    if (uiContext.isClosed()) {
        return;
    }

    var last = uiContext.getLast();

    if (last === null || last === undefined || last === "") {
        return;
    }

    if (last === "btnChangeMorph") {
        handleChangeMorph(c, uiContext);
    } else if (last === "btnRefresh") {
        handleRefresh(c, uiContext);
    } else if (last === "btnClose") {
        handleClose(c, uiContext);
    } else if (last.indexOf("player_") === 0) {
        var chosenName = last.substring(7);
        handlePlayerSelected(c, uiContext, chosenName);
    }
}
```
