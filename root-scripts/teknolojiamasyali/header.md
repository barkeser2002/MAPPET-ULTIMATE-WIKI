# teknolojiamasyali.js — header() (satır 1352)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function header(ui, st)
{
    var head = ui.label(" ").id("head");

    pos(head, 0, 0, PW, 30);

    for (var i = 0; i < TABS.length; i++) head.keybind(TABS[i].key, "hk_" + TABS[i].id, TABS[i].name + " sekmesi");

    head.keybind(28, "hk_main", "Ana eylem");
    head.keybind(19, "hk_scan", "Tara");

    var track = ui.label(" ").id("etrack");

    pos(track, 222, 8, 108, 9);
    track.background(argb(190, 0, 0, 0));

    var w = Math.max(1, Math.round(106 * st.energy / MAX_ENERGY));
    var fill = ui.label(" ").id("efill");

    pos(fill, 223, 9, w, 7);
    fill.background(st.energy < 25 ? argb(255, 255, 60, 90) : argb(255, 40, 220, 255));

    mkLabel(ui, st.opts.energy ? "SİSTEM GÜCÜ " + Math.floor(st.energy) + "%" : "GÜÇ SINIRSIZ", "etxt", 222, 18, 108, 10, 0xa8f4ff);
    mkLabel(ui, flagText(st), "flags", 168, 5, 50, 10, 0xff70d8);
    mkLabel(ui, st.hack ? "HACK %" + Math.round(st.hack.t / st.hack.dur * 100) : "", "work", 168, 17, 50, 10, 0x80b8c8);
}
```
