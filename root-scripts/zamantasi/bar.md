# zamantasi.js — bar() (satır 167)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function bar(e, text)
{
    e.executeCommand('title @s actionbar {"text":"' + String(text).replace(/"/g, "'") + '","color":"green"}');
}
```
