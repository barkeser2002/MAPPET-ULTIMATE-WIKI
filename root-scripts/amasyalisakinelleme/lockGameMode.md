# amasyalisakinelleme.js — lockGameMode() (satır 923)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function lockGameMode(e) {
    if (!CFG.LOCK_GAMEMODE) {
        return;
    }

    try {
        var gm = Number(e.getGameMode());

        if (gm === 0 || gm === 1) {
            var st = e.getStates();

            if (!st.has(K_GM)) {
                st.setNumber(K_GM, gm);
            }
            e.setGameMode(2);
        }
    } catch (ex) {
    }
}
```
