// ===================== AYARLAR =====================
var CW = 520;
var CH = 340;
var TOP_H = 26;
var TOOL_H = 32;
var PAL_H = 32;
var GAP = 6;

var BG = 0xff1a1a1f;
var PANEL = 0xff25252f;
var PANEL_HI = 0xff2f2f3a;
var LINE = 0xff3a3a45;
var TEXT = 0xffe8e8f0;
var TEXT_DIM = 0xffa0a0b0;
var ACCENT = 0xff5aa9ff;

var COLORS = [
    ["c0", "White",  "4294967295"],
    ["c1", "Black",  "4278190080"],
    ["c2", "Red",    "4294901760"],
    ["c3", "Orange", "4294936320"],
    ["c4", "Yellow", "4294967040"],
    ["c5", "Lime",   "4287688960"],
    ["c6", "Green",  "4278255360"],
    ["c7", "Cyan",   "4278255615"],
    ["c8", "Blue",   "4278190335"],
    ["c9", "Purple", "4287168660"],
    ["cA", "Pink",   "4294930875"]
];

function brushSize(s) {
    if (s === "s") return 2;
    if (s === "l") return 8;
    if (s === "x") return 12;
    return 5;
}

// ===================== MAIN =====================
function main(c)
{
    var states = c.getSubject().getStates();
    states.setString("mod", "kalem");
    states.setString("renk", "4278190080");
    states.setString("size", "m");
    states.setNumber("lastX", -1);
    states.setNumber("lastY", -1);

    var ui = mappet.createUI(c, "EPaint").background();

    // Status Bar
    var status = ui.graphics().id("status");
    status.rx(0.5, -CW/2).ry(0.5, -CH/2 - TOP_H - TOOL_H - GAP).wh(CW, TOP_H);

    // Tools Bar
    var tools = ui.graphics().id("tools");
    tools.rx(0.5, -CW/2).ry(0.5, -CH/2 - TOOL_H).wh(CW, TOOL_H);
    tools.rect(0, 0, CW, TOOL_H, PANEL_HI);
    tools.rect(0, TOOL_H-1, CW, 1, LINE);

    // Canvas
    var canvas = ui.graphics().id("canvas");
    canvas.rxy(0.5, 0.5).wh(CW, CH).anchor(0.5);
    canvas.rect(0, 0, CW, CH, BG);

    // Ana Click Alanı (canvas + renk paleti)
    var click = ui.click().id("click");
    click.rxy(0.5, 0.5).wh(CW, CH + PAL_H + 50).anchor(0.5).updateDelay(0);

    // Butonlar
    var ty = -CH/2 - TOOL_H + 4;
    ui.icon("edit").id("kalem").rx(0.5, -CW/2 + 10).ry(0.5, ty).wh(26, 26);
    ui.icon("remove").id("silgi").rx(0.5, -CW/2 + 42).ry(0.5, ty).wh(26, 26);
    ui.icon("refresh").id("temizle").rx(0.5, -CW/2 + 74).ry(0.5, ty).wh(26, 26);

    // Size Butonları
    ui.button("S").id("size_s").rx(0.5, -CW/2 + 130).ry(0.5, ty).wh(28, 26);
    ui.button("M").id("size_m").rx(0.5, -CW/2 + 162).ry(0.5, ty).wh(28, 26);
    ui.button("L").id("size_l").rx(0.5, -CW/2 + 194).ry(0.5, ty).wh(28, 26);
    ui.button("XL").id("size_x").rx(0.5, -CW/2 + 228).ry(0.5, ty).wh(32, 26);

    // Close
    ui.icon("close").id("kapat").rx(0.5, CW/2 - 30).ry(0.5, ty).wh(26, 26);

    c.getSubject().openUI(ui);
}

// ===================== HANDLER =====================
function EPaint(c)
{
    var ui = c.getSubject().getUIContext();
    if (!ui || ui.isClosed()) return;

    var last = ui.getLast();
    var states = c.getSubject().getStates();
    var data = ui.getData();

    // Araçlar
    if (last === "kalem") states.setString("mod", "kalem");
    if (last === "silgi") states.setString("mod", "silgi");

    if (last === "temizle") {
        var canvas = ui.get("canvas");
        canvas.removeAll();
        canvas.rect(0, 0, CW, CH, BG);
        states.setNumber("lastX", -1);
        states.setNumber("lastY", -1);
        return;
    }
    if (last === "kapat") {
        c.getSubject().closeUI();
        return;
    }

    // Boyut
    if (last === "size_s") states.setString("size", "s");
    if (last === "size_m") states.setString("size", "m");
    if (last === "size_l") states.setString("size", "l");
    if (last === "size_x") states.setString("size", "x");

    // ===================== RENK SEÇİMİ =====================
    if (last === "click")
    {
        var list = data.getList("click");
        if (list.size() < 5) return;

        var x = Math.floor(list.getFloat(0));
        var y = Math.floor(list.getFloat(1));

        // Renk paleti tıklama kontrolü (alt kısım)
        if (y > CH + 20 && y < CH + PAL_H + 40)
        {
            var palStartX = CW/2 - (COLORS.length * 26 / 2);
            var index = Math.floor((x - palStartX) / 26);
            
            if (index >= 0 && index < COLORS.length)
            {
                states.setString("renk", COLORS[index][2]);
                states.setString("mod", "kalem");
                return;
            }
        }

        // Canvas çizim alanı
        if (x >= 0 && y >= 0 && x <= CW && y <= CH)
        {
            var canvas = ui.get("canvas");
            var mod = states.getString("mod");
            var renk = parseInt(states.getString("renk"));
            var bs = brushSize(states.getString("size"));
            var color = (mod === "silgi") ? BG : renk;
            var size = (mod === "silgi") ? bs + 6 : bs;

            var lx = states.getNumber("lastX");
            var ly = states.getNumber("lastY");

            if (lx >= 0 && ly >= 0) {
                var dx = x - lx;
                var dy = y - ly;
                var dist = Math.sqrt(dx*dx + dy*dy);
                var steps = Math.max(1, Math.ceil(dist / 2.5));

                for (var i = 0; i <= steps; i++) {
                    var t = i / steps;
                    var px = Math.floor(lx + dx * t);
                    var py = Math.floor(ly + dy * t);
                    canvas.rect(px - Math.floor(size/2), py - Math.floor(size/2), size, size, color);
                }
            } else {
                canvas.rect(x - Math.floor(size/2), y - Math.floor(size/2), size, size, color);
            }

            states.setNumber("lastX", x);
            states.setNumber("lastY", y);
        }
    }
}