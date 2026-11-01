# Mayintarlasi.js — handler() (satır 274)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
function handler(c) {
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var states = c.getSubject().getStates();
    var grid = stringToGrid(states.getString("grid"));

    // Close
    if (last === "kapat") { c.getSubject().closeUI(); return; }

    // New Game
    if (last === "newGame") {
        grid = newGrid();
        states.setString("grid", gridToString(grid));
        states.setString("state", "play");
        states.setString("flagMode", "off");
        drawGrid(uiContext, grid, false, false);
        drawStatus(uiContext, states, grid);
        drawControls(uiContext, states);
        return;
    }

    // Toggle Flag
    if (last === "toggleFlag") {
        var fm = states.getString("flagMode");
        states.setString("flagMode", fm === "on" ? "off" : "on");
        drawStatus(uiContext, states, grid);
        drawControls(uiContext, states);
        return;
    }

    // Click on board
    if (last === "click") {
        var gameState = states.getString("state");
        if (gameState !== "play") return;

        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        // Hücre hesapla
        var col = Math.floor((mx - 10) / CELL);
        var row = Math.floor((my - 10) / CELL);
        if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return;

        var cell = grid[row][col];
        var flagMode = states.getString("flagMode");

        if (flagMode === "on") {
            // Bayrak koy/kaldır
```
