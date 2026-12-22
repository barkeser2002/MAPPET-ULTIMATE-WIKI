# atari.js — main() (satır 644)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- giris noktasi
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    var name = String(p.getName());
    var hi = Math.floor(p.getStates().getNumber("br.hi"));
    var s = load(name);

    if (!s || s.ph === "over" || s.ph === "win" || s.ph === "menu")
    {
        s = newGame(hi, 1, 0, 3, "menu");
    }
    else
    {
        if (s.ph === "play" || s.ph === "ready") s.pp = s.ph;

        s.ph = "pause";
        s.hi = Math.max(s.hi, hi);
    }

    render(c, p, s);
}
```
