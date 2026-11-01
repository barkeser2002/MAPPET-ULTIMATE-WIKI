# chroma_trail.js — getLife() (satır 178)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function getLife(st) {
    return st.has(K_LIFE) ? clampLife(st.getNumber(K_LIFE)) : DEFAULT_LIFE;
}
```
