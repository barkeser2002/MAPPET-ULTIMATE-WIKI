# spatial_interference.js — bolgeBul() (satır 266)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function bolgeBul(v, id)
{
    for (var i = 0; i < v.zonlar.length; i++)
    {
        if (v.zonlar[i].id === id) return v.zonlar[i];
    }

    return null;
}
```
