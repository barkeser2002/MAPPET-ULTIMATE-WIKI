# TelsizByPolat.js — main() (satır 581)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    if (numaraAl(c, p.getName()) === "")
    {
        numaraEkraniAc(c, p);
    }
    else
    {
        anaEkranAc(c, p);
    }
}
```
