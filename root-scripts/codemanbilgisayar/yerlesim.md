# codemanbilgisayar.js — yerlesim() (satır 1463)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function yerlesim(W, H) {
    var L = { W: W, H: H };
    L.kucuk = H < 300;
    L.TB = L.kucuk ? 14 : 16;
    L.DK = L.kucuk ? 26 : 32;
    L.wx = 4; L.wy = L.TB + 3;
    L.ww = W - 8; L.wh = H - L.TB - L.DK - 6;
    L.TH = 15;
    L.cx = L.wx + 4; L.cy = L.wy + L.TH + 3;
    L.cw = L.ww - 8; L.ch = L.wh - L.TH - 7;
    L.SATIR = L.kucuk ? 22 : 26;   // liste satiri
    L.BH = L.kucuk ? 15 : 17;      // buton yuksekligi
    return L;
}
```
