# animasyonamasyali.js — sahipMi() (satır 117)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahipMi(p)
{
    return p !== null && p !== undefined && p.isPlayer() && kucuk(p.getName()) === kucuk(SAHIP);
}
```
