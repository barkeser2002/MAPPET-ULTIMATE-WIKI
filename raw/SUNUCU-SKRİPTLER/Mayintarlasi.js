

var COLS = 10;
var ROWS = 10;
var MINES = 15;
var CELL = 22;
var CW = COLS * CELL + 20;
var CH = ROWS * CELL + 20;
var TOP_H = 24;
var BOT_H = 28;
var GAP = 4;


var BG        = 0xff121218;
var PANEL     = 0xff1e1e28;
var PANEL_HI  = 0xff262633;
var LINE      = 0xff3a3a4a;
var TEXT      = 0xfff0f0f8;
var TEXT_DIM  = 0xff9090a0;
var ACCENT    = 0xff5aa9ff;
var CELL_HIDE = 0xff2a2a3a;
var CELL_OPEN = 0xff18181f;
var CELL_MINE = 0xffff4444;
var CELL_FLAG = 0xffffaa22;
var CELL_WIN  = 0xff44ff88;

var NUM_COLORS = [
    0xff18181f,   // 0 — boş
    0xff5aa9ff,   // 1 — mavi
    0xff44cc66,   // 2 — yeşil
    0xffff5555,   // 3 — kırmızı
    0xff9966ff,   // 4 — mor
    0xffff8833,   // 5 — turuncu
    0xff33cccc,   // 6 — cyan
    0xffcccc33,   // 7 — sarı
    0xffff66aa    // 8 — pembe
];

// ==== Grid verisi ====
// grid[r][c] = { mine, open, flag, count }
// States üzerinde JSON olarak saklanıyor

function newGrid() {
    var grid = [];
    for (var r = 0; r < ROWS; r++) {
        grid[r] = [];
        for (var c = 0; c < COLS; c++) {
            grid[r][c] = { mine: false, open: false, flag: false, count: 0 };
        }
    }
    // Mayın yerleştir
    var placed = 0;
    while (placed < MINES) {
        var rr = Math.floor(Math.random() * ROWS);
        var cc = Math.floor(Math.random() * COLS);
        if (!grid[rr][cc].mine) {
            grid[rr][cc].mine = true;
            placed++;
        }
    }
    // Komşu sayıları hesapla
    for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
            if (grid[r][c].mine) continue;
            var cnt = 0;
            for (var dr = -1; dr <= 1; dr++) {
                for (var dc = -1; dc <= 1; dc++) {
                    var nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc].mine) cnt++;
                }
            }
            grid[r][c].count = cnt;
        }
    }
    return grid;
}

function gridToString(grid) {
    var s = "";
    for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
            var cell = grid[r][c];
            s += (cell.mine ? "1" : "0");
            s += (cell.open ? "1" : "0");
            s += (cell.flag ? "1" : "0");
            s += cell.count;
            if (c < COLS - 1) s += ",";
        }
        if (r < ROWS - 1) s += ";";
    }
    return s;
}

function stringToGrid(s) {
    var grid = [];
    var rows = s.split(";");
    for (var r = 0; r < ROWS; r++) {
        grid[r] = [];
        var cells = rows[r].split(",");
        for (var c = 0; c < COLS; c++) {
            var d = cells[c];
            grid[r][c] = {
                mine: d.charAt(0) === "1",
                open: d.charAt(1) === "1",
                flag: d.charAt(2) === "1",
                count: parseInt(d.charAt(3))
            };
        }
    }
    return grid;
}

// Flood fill — boş hücreleri aç
function floodOpen(grid, r, c) {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
    var cell = grid[r][c];
    if (cell.open || cell.flag || cell.mine) return;
    cell.open = true;
    if (cell.count === 0) {
        for (var dr = -1; dr <= 1; dr++) {
            for (var dc = -1; dc <= 1; dc++) {
                if (dr !== 0 || dc !== 0) floodOpen(grid, r + dr, c + dc);
            }
        }
    }
}

function countOpen(grid) {
    var n = 0;
    for (var r = 0; r < ROWS; r++)
        for (var c = 0; c < COLS; c++)
            if (grid[r][c].open) n++;
    return n;
}

function countFlags(grid) {
    var n = 0;
    for (var r = 0; r < ROWS; r++)
        for (var c = 0; c < COLS; c++)
            if (grid[r][c].flag) n++;
    return n;
}

function checkWin(grid) {
    return countOpen(grid) === (ROWS * COLS - MINES);
}

// ==== Çizim ====
function drawGrid(uiContext, grid, gameOver, won) {
    var gfx = uiContext.get("board");
    gfx.removeAll();
    gfx.rect(0, 0, CW, CH, BG);

    var ox = 10, oy = 10;
    for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
            var cell = grid[r][c];
            var x = ox + c * CELL;
            var y = oy + r * CELL;

            if (cell.open) {
                if (cell.mine) {
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_MINE);
                    gfx.text("✸", x + CELL / 2, y + 4, TEXT, 0.5, 0.0);
                } else {
                    var bg = won ? CELL_WIN : CELL_OPEN;
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, bg);
                    if (cell.count > 0) {
                        gfx.text("" + cell.count, x + CELL / 2, y + 4, NUM_COLORS[cell.count], 0.5, 0.0);
                    }
                }
            } else if (cell.flag) {
                gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_HIDE);
                gfx.text("⚑", x + CELL / 2, y + 4, CELL_FLAG, 0.5, 0.0);
            } else {
                if (gameOver && cell.mine) {
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_MINE);
                    gfx.text("✸", x + CELL / 2, y + 4, TEXT, 0.5, 0.0);
                } else {
                    gfx.rect(x + 1, y + 1, CELL - 2, CELL - 2, CELL_HIDE);
                }
            }
            // ince kenarlık
            gfx.rect(x, y, CELL, 1, LINE);
            gfx.rect(x, y, 1, CELL, LINE);
        }
    }
    // alt ve sağ kenarlıklar
    gfx.rect(ox, oy + ROWS * CELL, COLS * CELL, 1, LINE);
    gfx.rect(ox + COLS * CELL, oy, 1, ROWS * CELL, LINE);
}

function drawStatus(uiContext, states, grid) {
    var bar = uiContext.get("statusBar");
    bar.removeAll();
    bar.rect(0, 0, CW, TOP_H, PANEL);
    bar.rect(0, TOP_H - 1, CW, 1, LINE);

    var gameState = states.getString("state"); // play, dead, win
    var flagMode = states.getString("flagMode");
    var flags = countFlags(grid);

    bar.text("Minesweeper", 8, 7, TEXT, 0.0, 0.0);

    var mineInfo = "Mines: " + MINES + "  Flags: " + flags;
    if (gameState === "dead") mineInfo = "BOOM! Game Over";
    else if (gameState === "win") mineInfo = "YOU WIN!";
    bar.text(mineInfo, CW / 2, 7, gameState === "win" ? CELL_WIN : (gameState === "dead" ? CELL_MINE : TEXT_DIM), 0.5, 0.0);

    // Bayrak modu göstergesi
    if (flagMode === "on") {
        bar.rect(CW - 40, 4, 34, 16, CELL_FLAG);
        bar.text("FLAG", CW - 23, 7, PANEL, 0.5, 0.0);
    }
}

function drawControls(uiContext, states) {
    var ctl = uiContext.get("controls");
    ctl.removeAll();
    ctl.rect(0, 0, CW, BOT_H, PANEL_HI);
    ctl.rect(0, 0, CW, 1, LINE);

    var flagMode = states.getString("flagMode");
    // Flag mode indicator
    if (flagMode === "on") {
        ctl.rect(4, 4, 60, 20, CELL_FLAG);
        ctl.text("Flag ON", 34, 7, PANEL, 0.5, 0.0);
    } else {
        ctl.rect(4, 4, 60, 20, LINE);
        ctl.text("Flag OFF", 34, 7, TEXT_DIM, 0.5, 0.0);
    }
}

// ==== main ====
function main(c) {
    var states = c.getSubject().getStates();

    var grid = newGrid();
    states.setString("grid", gridToString(grid));
    states.setString("state", "play");
    states.setString("flagMode", "off");

    var ui = mappet.createUI(c, "handler").background();

    var totalH = TOP_H + GAP + CH + GAP + BOT_H;

    // Status bar
    var statusBar = ui.graphics().id("statusBar");
    statusBar.rx(0.5, -CW / 2).ry(0.5, -CH / 2 - GAP - TOP_H).wh(CW, TOP_H);

    // Board
    var board = ui.graphics().id("board");
    board.rxy(0.5, 0.5).wh(CW, CH).anchor(0.5);

    // Click layer
    var click = ui.click().id("click");
    click.rxy(0.5, 0.5).wh(CW, CH).anchor(0.5).updateDelay(0);

    // Controls
    var controls = ui.graphics().id("controls");
    controls.rx(0.5, -CW / 2).ry(0.5, CH / 2 + GAP).wh(CW, BOT_H);

    // Butonlar
    var btnY = CH / 2 + GAP + 4;
    ui.button("⚑ Flag").id("toggleFlag").rx(0.5, -CW / 2 + 4).ry(0.5, btnY).wh(64, 20).tooltip("Toggle flag mode", 1);
    ui.button("New").id("newGame").rx(0.5, CW / 2 - 72).ry(0.5, btnY).wh(40, 20).tooltip("New game", 1);
    ui.icon("close").id("kapat").rx(0.5, CW / 2 - 26).ry(0.5, btnY).wh(20, 20).tooltip("Close", 1);

    // İlk çizim
    c.getSubject().openUI(ui);
}

// ==== handler ====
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
            if (!cell.open) {
                cell.flag = !cell.flag;
            }
        } else {
            // Hücre aç
            if (cell.flag || cell.open) return;

            if (cell.mine) {
                // BOOM
                cell.open = true;
                states.setString("state", "dead");
                states.setString("grid", gridToString(grid));
                drawGrid(uiContext, grid, true, false);
                drawStatus(uiContext, states, grid);
                return;
            }

            floodOpen(grid, row, col);

            if (checkWin(grid)) {
                states.setString("state", "win");
                states.setString("grid", gridToString(grid));
                drawGrid(uiContext, grid, false, true);
                drawStatus(uiContext, states, grid);
                return;
            }
        }

        states.setString("grid", gridToString(grid));
        drawGrid(uiContext, grid, false, false);
        drawStatus(uiContext, states, grid);
    }
}