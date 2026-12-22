# atari.js — setBrick() (satır 185)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function setBrick(s, i, ch)
{
    s.br = s.br.substring(0, i) + ch + s.br.substring(i + 1);
}
```
