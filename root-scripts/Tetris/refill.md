# Tetris.js — refill() (satır 151)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function refill(s)
{
    while (s.nx.length < 7)
    {
        var bag = [1, 2, 3, 4, 5, 6, 7];

        for (var i = bag.length - 1; i > 0; i--)
        {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = bag[i];

            bag[i] = bag[j];
            bag[j] = tmp;
        }

        s.nx = s.nx.concat(bag);
    }
}
```
