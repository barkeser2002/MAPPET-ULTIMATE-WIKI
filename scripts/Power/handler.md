# Power.js — handler() (satır 60)

[← Power.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var ui = c.getSubject().getUIContext();

    if (!ui || ui.isClosed()) return;

    if (ui.getLast() !== "click") return;

    var s = c.getSubject().getStates();

    if (s.getString("cps_active") !== "1") return;

    var clicks = parseInt(s.getString("cps_clicks")) + 1;

    s.setString("cps_clicks", "" + clicks);

    updateUI(c);
}
```
