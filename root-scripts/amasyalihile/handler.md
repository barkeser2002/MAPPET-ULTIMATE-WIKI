# amasyalihile.js — handler() (satır 155)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- UI handler
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    var data = ctx.getData();
    var st = p.getStates();
    var i, id;

    if (last === "close")
    {
        p.closeUI();

        return;
    }

    if (last === "all_on" || last === "all_off")
    {
        var value = (last === "all_on");

        for (i = 0; i < TOGGLES.length; i++)
        {
            id = TOGGLES[i];
            st.setNumber("hx." + id, value ? 1 : 0);
            ctx.get(id).state(value);
            applyChange(c, p, id);
        }

        return;
    }

    for (i = 0; i < TOGGLES.length; i++)
    {
        if (last === TOGGLES[i])
        {
            st.setNumber("hx." + last, data.getBoolean(last) ? 1 : 0);
            applyChange(c, p, last);

            return;
        }
    }

    if (last === "flyspeed" || last === "walkspeed" || last === "cps" || last === "reach" || last === "range")
    {
        st.setNumber("hx." + last, data.getDouble(last));
        applyChange(c, p, last);
    }
}
```
