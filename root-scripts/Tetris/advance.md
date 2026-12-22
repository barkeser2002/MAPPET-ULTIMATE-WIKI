# Tetris.js — advance() (satır 455)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// bir oyun dongusu (her LOOP tick)
function advance(s, ev)
{
    s.fr++;

    if (s.ph === "clear")
    {
        s.ca++;
        ev.flash = true;

        if (s.ca >= 4) collapse(s, ev);

        return;
    }

    if (s.ph !== "play" || !s.pc) return;

    s.gc++;

    if (grounded(s))
    {
        s.ld++;

        if (s.ld >= LOCK_LOOPS) { lockPiece(s, ev); ev.moved = true; }

        return;
    }

    if (s.gc >= dropLoops(s.lv))
    {
        s.gc = 0;
        s.pc.y++;
        s.ld = 0;
        ev.moved = true;
    }
}
```
