# Tetris.js — handler() (satır 797)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
// ---------------------------------------------------------------- tus girdisi
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var key = String(ctx.getHotkey());

    if (key.length === 0) return;

    var name = String(p.getName());
    var s = load(name);

    if (!s) return;

    if (key === "menu")
    {
        if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }

        commitHi(p, s);
        save(name, s);
        p.executeScript(HUB);

        return;
    }

    var ev = {};
    var phBefore = s.ph;
    var playing = (s.ph === "play" && s.pc);

    if (key === "left" && playing) tryMove(s, -1);
    else if (key === "right" && playing) tryMove(s, 1);
    else if (key === "rot" && playing) tryRotate(s, 1);
    else if (key === "rotl" && playing) tryRotate(s, -1);
    else if (key === "down" && playing)
    {
        if (!softDrop(s, ev)) { s.ld = LOCK_LOOPS; }
    }
    else if (key === "hold" && playing) holdPiece(s, ev);
    else if (key === "space")
    {
        if (playing) { hardDrop(s, ev); sfx(p, "minecraft:block.anvil.land", 0.4, 1.6); }
        else if (s.ph === "menu") { s = newGame(s.hi, "play"); ev.board = ev.side = ev.hud = true; }
        else if (s.ph === "pause") { s.ph = s.pp === "clear" ? "clear" : "play"; }
        else if (s.ph === "over") { s = newGame(Math.max(s.hi, s.sc), "play"); ev.board = ev.side = ev.hud = true; }
    }
    else if (key === "pause")
    {
        if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }
        else if (s.ph === "pause") s.ph = s.pp === "clear" ? "clear" : "play";
    }
```
