# KezarAda.js — titleRaw() (satır 624)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function titleRaw(c, playerName, title, subtitle)
{
    runCommand(c, "/title " + playerName + " title {\"text\":\"" + escapeJson(stripColor(title)) + "\",\"color\":\"dark_red\"}");
    runCommand(c, "/title " + playerName + " subtitle {\"text\":\"" + escapeJson(stripColor(subtitle)) + "\",\"color\":\"gray\"}");
}
```
