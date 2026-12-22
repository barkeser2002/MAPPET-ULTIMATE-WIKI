# KezarAda.js — nowMs() (satır 894)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function nowMs()
{
    try { return java.lang.System.currentTimeMillis(); } catch (e1) {}
    return new Date().getTime();
}
```
