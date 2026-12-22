# amasyalisakinelleme.js — setFrozenFlag() (satır 810)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  DONUK İŞARETİ (oyuncu/NPC: state, her canlı: entity data)
// ---------------------------------------------------------------------
function setFrozenFlag(e, on) {
    try {
        var st = e.getStates();

        if (st !== null && st !== undefined) {
            st.setNumber(K_FROZEN, on ? 1 : 0);
        }
    } catch (ex) {
    }

    try {
        e.getEntityData().setBoolean("ye_frozen", on);
    } catch (ex2) {
    }
}
```
