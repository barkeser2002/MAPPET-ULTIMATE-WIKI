# teknolojiamasyali.js — glitchStep() (satır 1107)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function glitchStep(c)
{
    for (var i = glitches.length - 1; i >= 0; i--)
    {
        var g = glitches[i];
        var e = g.player ? PL[g.name] : g.e;

        if (e === undefined || e === null || gt > g.until) { glitches.splice(i, 1); continue; }

        g.t++;

        var p = e.getPosition();

        if (g.kind === "glitch")
        {
            if (g.t % 4 === 0)
            {
                for (var k = 0; k < 4; k++) pc(e, p.x + (Math.random() - 0.5) * 1.6, p.y + Math.random() * 2, p.z + (Math.random() - 0.5) * 1.6, Math.random() < 0.5 ? C_CYAN : C_MAG);

                psSelf(e, "block.note.bit", 0.6, 0.5 + Math.random() * 1.5);
            }

            if (g.t % 10 === 0 && Math.random() < 0.5) e.executeCommand("effect @s blindness 1 0 true");

            if (g.t % 14 === 0 && g.player) bar(e, GLITCH_TEXT[Math.floor(Math.random() * GLITCH_TEXT.length)], Math.random() < 0.5 ? "aqua" : "light_purple");
        }
        else if (g.kind === "alarm")
        {
            if (g.t % 10 === 0)
            {
                psSelf(e, "block.note.bass", 1.0, (g.t / 10) % 2 === 0 ? 1.4 : 0.6);

                if (g.player) bar(e, (g.t / 10) % 2 === 0 ? "!! GÜVENLİK İHLALİ !!" : "!! BAĞLANTI İZLENİYOR !!", "red");
            }
        }
    }

    for (var j = empLocks.length - 1; j >= 0; j--)
    {
        if (gt >= empLocks[j].until)
        {
            empLocks[j].e.setAIEnabled(empLocks[j].ai);
            empLocks.splice(j, 1);
        }
    }
}
```
