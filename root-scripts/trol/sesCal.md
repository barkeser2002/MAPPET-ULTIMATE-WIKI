# trol.js — sesCal() (satır 228)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(c, q, ad, ses)
{
    var pp = q.getPosition();

    c.executeCommand("/playsound " + ses + " master " + ad + " " + pp.x.toFixed(2) + " " + pp.y.toFixed(2) + " " + pp.z.toFixed(2) + " " + SES_HACMI + " 1");
}
```
