# atari.js — commitHi() (satır 79)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function commitHi(p, s)
{
    var st = p.getStates();

    if (s.sc > st.getNumber("br.hi")) st.setNumber("br.hi", s.sc);

    s.hi = Math.max(s.hi, s.sc);
}
```
