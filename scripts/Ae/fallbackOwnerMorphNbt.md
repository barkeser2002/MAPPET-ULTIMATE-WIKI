# Ae.js — fallbackOwnerMorphNbt() (satır 790)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function fallbackOwnerMorphNbt(owner)
{
    var skin = "";
    try { skin = owner.getSkin(); } catch (e) {}

    if (skin && String(skin).length > 0)
    {
        return '{Name:"blockbuster.fred_3d",Skin:"' + escapeNbtString(skin) + '",ForcedSettings:0b}';
    }

    return '{Name:"blockbuster.fred_3d",ForcedSettings:0b}';
}
```
