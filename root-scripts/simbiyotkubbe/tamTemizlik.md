# simbiyotkubbe.js — tamTemizlik() (satır 323)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// Her \u015feyi an\u0131nda eski haline getirir
function tamTemizlik(c, st)
{
    var ps = oyuncular(c);
    var ws = dunyalar(ps);
    var dim;
    var time0 = num(st, "kb.time0", 6000);
    var dlc = str(st, "kb.dlc0") !== "false";

    for (dim in ws)
    {
        if (!ws.hasOwnProperty(dim)) continue;

        try { ws[dim].setGameRule("doDaylightCycle", dlc); ws[dim].setTime(time0); ws[dim].setRaining(num(st, "kb.rain0", 0) === 1); } catch (err) { }
    }

    try { c.executeCommand("/weather " + (num(st, "kb.rain0", 0) === 1 ? "rain" : "clear") + " 1000000"); } catch (e2) { }

    for (var i = 0; i < ps.length; i++) etkiTemizle(ps[i]);

    st.setNumber("kb.on", 0);
    st.setNumber("kb.faz", 0);
}
```
