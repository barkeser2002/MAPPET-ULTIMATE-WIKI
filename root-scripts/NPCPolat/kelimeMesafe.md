# NPCPolat.js — kelimeMesafe() (satır 1229)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// İki kelime arası düzenleme mesafesi (harf eksik/fazla/yanlış + yer değiştirme = 1)
function kelimeMesafe(a, b)
{
    var al = a.length;
    var bl = b.length;

    if (Math.abs(al - bl) > 2) return 99;

    var d = [];
    var i, j;

    for (i = 0; i <= al; i++)
    {
        d[i] = [i];
    }

    for (j = 0; j <= bl; j++)
    {
        d[0][j] = j;
    }

    for (i = 1; i <= al; i++)
    {
        for (j = 1; j <= bl; j++)
        {
            var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;

            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);

            if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1))
            {
                d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
            }
        }
    }

    return d[al][bl];
}
```
