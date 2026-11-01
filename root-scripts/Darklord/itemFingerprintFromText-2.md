# Darklord.js — itemFingerprintFromText() (satır 3620)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](itemFingerprintFromText.md)

```javascript
    var match = s.match(/^\S+\s+(.+)$/);
    return match ? trim(match[1]) : "";
}

function safeCancel(c)
{
    try { c.cancel(); } catch (e1) {}
    try { c.setCancelled(true); } catch (e2) {}
    try { c.setCanceled(true); } catch (e3) {}
}

function mcPlayerOf(player)
{
    try { return player.getMinecraftPlayer(); } catch (e1) {}
    try { return player.getMinecraftEntity(); } catch (e2) {}
    return null;
}

function nbtText(nbt)
{
    if (!nbt) return "";
    try { return String(nbt.stringify()); } catch (e1) {}
    try { return String(nbt.toString()); } catch (e2) {}
    return String(nbt);
}

function getDataString(data, key, fallback)
{
    try
    {
        if (data && data.has && data.has(key)) return String(data.getString(key));
    }
    catch (e1) {}

    try
    {
        if (data && data.getString) return String(data.getString(key));
    }
    catch (e2) {}

    return fallback;
}

function play(world, name, x, y, z, volume, pitch)
{
    try
    {
        if (world) world.playSound(name, x, y, z, volume, pitch);
    }
    catch (e) {}
}

function startsWith(text, prefix)
{
    return String(text).indexOf(prefix) === 0;
}

function trim(s)
{
    return String(s).replace(/^\s+|\s+$/g, "");
}

function lower(s)
{
    return String(s).toLowerCase();
}

function equalsName(a, b)
{
    return lower(String(a || "")) === lower(String(b || ""));
}

function shortText(text, max)
{
    text = String(text || "");
    if (text.length <= max) return text;
    return text.substring(0, max) + "...";
}

function nowMs()
{
    try { return Number(Date.now()); } catch (e) {}
    return new Date().getTime();
}
```
