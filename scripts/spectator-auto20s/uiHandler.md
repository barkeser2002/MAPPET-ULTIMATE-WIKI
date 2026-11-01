# spectator-auto20s.js — uiHandler() (satır 113)

[← spectator-auto20s.js](index.md) · [← Master](../../wiki.md)

```javascript
function uiHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "start") {
        var dur = getSavedDur(p);
        p.closeUI();
        beginEffect(c, p, dur);
        return;
    }

    // Sure ayarla
    var dur = getSavedDur(p);
    if      (last === "m10") dur -= 10;
    else if (last === "m1")  dur -= 1;
    else if (last === "p1")  dur += 1;
    else if (last === "p10") dur += 10;

    if (dur < MIN_DUR) dur = MIN_DUR;
    if (dur > MAX_DUR) dur = MAX_DUR;
    p.getStates().setNumber("spec_duration", dur);

    var lbl = ctx.get("dur_label");
    if (lbl) lbl.label(durLabel(dur));
}
```
