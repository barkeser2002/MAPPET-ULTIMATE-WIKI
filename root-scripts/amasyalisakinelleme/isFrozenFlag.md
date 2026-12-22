# amasyalisakinelleme.js — isFrozenFlag() (satır 826)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function isFrozenFlag(e) {
    try {
        var st = e.getStates();

        if (st !== null && st !== undefined) {
            return st.has(K_FROZEN) && Number(st.getNumber(K_FROZEN)) === 1;
        }
    } catch (ex) {
    }

    try {
        return e.getEntityData().getBoolean("ye_frozen") === true;
    } catch (ex2) {
    }
    return false;
}
```
