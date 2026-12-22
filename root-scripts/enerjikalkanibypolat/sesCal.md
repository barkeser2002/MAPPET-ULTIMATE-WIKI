# enerjikalkanibypolat.js — sesCal() (satır 49)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(c, pos, ses, ses_pitch, ses_vol) {
    cmd(c, "playsound " + ses + " neutral " + menzilSecici(pos) + " " +
        pos.x.toFixed(1) + " " + pos.y.toFixed(1) + " " + pos.z.toFixed(1) + " " + ses_vol + " " + ses_pitch);
}
```
