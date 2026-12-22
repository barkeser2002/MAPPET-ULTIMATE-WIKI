# Tetris.js — commitHi() (satır 84)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function commitHi(p, s)
{
    var st = p.getStates();

    if (s.sc > st.getNumber("tt.hi")) st.setNumber("tt.hi", s.sc);

    s.hi = Math.max(s.hi, s.sc);
}
```
