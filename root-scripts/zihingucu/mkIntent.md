# zihingucu.js — mkIntent() (satır 676)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function mkIntent(id, danger)
{
    var b = INTENTS[id];

    return { id: id, text: b.text, short: b.short, conf: b.conf, danger: danger === undefined ? b.danger : danger };
}
```
