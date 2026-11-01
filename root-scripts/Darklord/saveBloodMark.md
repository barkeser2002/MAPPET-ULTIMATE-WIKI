# Darklord.js — saveBloodMark() (satır 3425)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveBloodMark(c, mark)
{
    var text = JSON.stringify(mark || {});
    try { mappet.set(BLOOD_MARK_KEY, text); } catch (e1) {}
    try { c.getServer().getStates().setString(BLOOD_MARK_KEY, text); } catch (e2) {}
}
```
