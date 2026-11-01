# Darklord.js — saveBloodSpreadMenuData() (satır 1046)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveBloodSpreadMenuData(p, data)
{
    var states = p.getStates();
    var blockId = trim(getDataString(data, "db_spread_block", ""));
    var radius = trim(getDataString(data, "db_spread_radius", ""));
    var duration = trim(getDataString(data, "db_spread_duration", ""));

    if (blockId.length > 0) states.setString(BLOOD_SPREAD_BLOCK_KEY, blockId);
    if (radius.length > 0) states.setString(BLOOD_SPREAD_RADIUS_KEY, radius);
    if (duration.length > 0) states.setString(BLOOD_SPREAD_DURATION_KEY, duration);
}
```
