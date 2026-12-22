# teknolojiamasyali.js — bar() (satır 148)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function bar(e, text, color)
{
    e.executeCommand('title @s actionbar {"text":"' + String(text).replace(/"/g, "'") + '","color":"' + (color || "aqua") + '"}');
}
```
