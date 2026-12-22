# teknolojiamasyali.js — doHack() (satır 387)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doHack(c, s, st)
{
    if (st.hack) return "Başka bir erişim sürüyor. Önce iptal et.";

    var f = st.found[st.selFound];

    if (!f) return "Listeden bir sistem seç.";

    if (f.kind === "device")
    {
        for (var i = 0; i < st.nodes.length; i++)
        {
            var n = st.nodes[i];

            if (n.x === f.x && n.y === f.y && n.z === f.z) return "Bu sistem zaten ağda.";
        }

        if (st.nodes.length >= MAX_NODES) return "Ağ sınırı: " + MAX_NODES + " sistem.";
    }
    else
    {
        for (var k = 0; k < st.robots.length; k++) if (st.robots[k].uid === f.uid) return "Bu robot zaten ağda.";

        if (st.robots.length >= MAX_ROBOTS) return "Robot sınırı: " + MAX_ROBOTS + ".";
    }

    if (!spend(st, 10)) return noEnergy(10, st);

    st.hack = { item: f, t: 0, dur: hackDuration(st, f.kind) };

    return "Erişim kırılıyor: " + foundLabel(f, 0) + " (" + Math.round(st.hack.dur / 20 * 10) / 10 + " sn)";
}
```
