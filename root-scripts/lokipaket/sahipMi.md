# lokipaket.js — sahipMi() (satır 119)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahipMi(p)
{
    return p !== null && p !== undefined && p.isPlayer() && (SAHIP === "" || kucuk(p.getName()) === kucuk(SAHIP));
}
```
