# amasyalimentalhistory.js — altSekmeler() (satır 1313)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function altSekmeler(B, tanim, y)
{
    var sub = sg(B, "mh_sub");
    var var1 = false;

    for (var i = 0; i < tanim.length; i++) if (tanim[i][0] === sub) var1 = true;

    if (!var1) { sub = tanim[0][0]; ss(B, "mh_sub", sub); }

    var x = CX;

    for (var j = 0; j < tanim.length; j++)
    {
        var w = 18 + tanim[j][1].length * 5;

        dugme(B, tanim[j][1], "sub_" + tanim[j][0], x, y, w, 16, sub === tanim[j][0] ? C_MOR : C_DUGME);

        x += w + 4;
    }

    return sub;
}
```
