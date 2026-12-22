# Tetris.js — touched() (satır 243)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// parcayi hareket ettirdikten sonra kilit gecikmesini yenile
function touched(s)
{
    if (grounded(s) && s.rs < 12)
    {
        s.ld = 0;
        s.rs++;
    }
}
```
