# bariskeser_skills.js — menuHandler() (satır 304)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function menuHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();
    if (last === "close") { p.closeUI(); return; }

    var N = SKILLS.length, PER = 30, pages = Math.ceil(N / PER);

    // Sayfa değiştir -> menüyü yeniden çiz
    if (last === "prev" || last === "next") {
        var pg = p.getStates().getNumber("bk_page");
        pg += (last === "next" ? 1 : -1);
        if (pg < 0) pg = 0;
        if (pg >= pages) pg = pages - 1;
        p.getStates().setNumber("bk_page", pg);
        openMenu(c);
        return;
    }

    // Yetenek seç
    if (last && last.charAt(0) === "s" && last.length > 1) {
        var n = parseInt(last.substring(1), 10);
        if (n >= 1 && n <= N) {
            p.getStates().setNumber("bk_skill", n);
            var page = p.getStates().getNumber("bk_page");
            var startI = page * PER + 1, endI = Math.min(N, (page + 1) * PER);
            for (var i = startI; i <= endI; i++) {
                var b = ctx.get("s" + i);
                if (b) styleButton(b, i, (i === n), p);
            }
            var sel = ctx.get("sel");
            if (sel) sel.label(selLabel(n));
            p.playStaticSound("minecraft:block.note.harp", 0.7, 1.6);
        }
    }
}
```
