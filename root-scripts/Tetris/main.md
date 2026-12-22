# Tetris.js — main() (satır 771)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- giris noktasi
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    var name = String(p.getName());
    var hi = Math.floor(p.getStates().getNumber("tt.hi"));
    var s = load(name);

    if (!s || s.ph === "over" || s.ph === "menu")
    {
        s = newGame(hi, "menu");
    }
    else
    {
        if (s.ph === "play" || s.ph === "clear") s.pp = s.ph;

        s.ph = "pause";
        s.hi = Math.max(s.hi, hi);
    }

    render(c, p, s);
}
```
