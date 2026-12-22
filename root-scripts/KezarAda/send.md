# KezarAda.js — send() (satır 889)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function send(p, text)
{
    try { if (p && p.send) p.send(TAG + text); } catch (e) {}
}
```
