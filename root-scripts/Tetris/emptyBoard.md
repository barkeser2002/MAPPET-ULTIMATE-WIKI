# Tetris.js — emptyBoard() (satır 142)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- oyun durumu
function emptyBoard()
{
    var out = "";

    for (var i = 0; i < NC * NR; i++) out += "0";

    return out;
}
```
