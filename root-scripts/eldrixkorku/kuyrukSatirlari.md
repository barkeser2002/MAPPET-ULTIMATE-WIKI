# eldrixkorku.js — kuyrukSatirlari() (satır 2870)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function kuyrukSatirlari(k)
{
    var v = [];

    for (var i = 0; i < k.length; i++)
    {
        v.push((i + 1) + ". +" + say(k[i].p.gec, 0) + "s " + kisalt(uiMetin(ozetle(k[i])), 24));
    }

    return v.length > 0 ? v : ["(kuyruk boş)"];
}
```
