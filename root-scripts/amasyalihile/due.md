# amasyalihile.js — due() (satır 32)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
// "every" tick'te bir true doner (oyuncu basina ayri zamanlayici)
function due(name, key, now, every)
{
    var k = "hx.t." + key + "." + name;
    var last = gnum(k);

    if (now - last >= every || now < last)
    {
        mappet.set(k, now);
        return true;
    }

    return false;
}
```
