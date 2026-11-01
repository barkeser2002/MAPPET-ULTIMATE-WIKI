# Darklord.js — saveFlightSnapshot() (satır 3030)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveFlightSnapshot(player)
{
    try
    {
        var states = player.getStates();
        states.setString("darkblood_toz_prev_saved", "1");
        var caps = getFlightCaps(player);
        states.setString("darkblood_toz_prev_allow", caps.allow ? "1" : "0");
        states.setString("darkblood_toz_prev_flying", caps.flying ? "1" : "0");
    }
    catch (e) {}
}
```
