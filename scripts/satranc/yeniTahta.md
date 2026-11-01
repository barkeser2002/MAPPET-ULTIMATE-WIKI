# satranc.js — yeniTahta() (satır 55)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function yeniTahta()
{
    var t = [];
    for (var i = 0; i < 64; i++) t[i] = "";
    t[0]="SK"; t[1]="SA"; t[2]="SF"; t[3]="SV"; t[4]="SS"; t[5]="SF"; t[6]="SA"; t[7]="SK";
    for (var i = 8; i < 16; i++) t[i] = "SP";
    for (var i = 48; i < 56; i++) t[i] = "BP";
    t[56]="BK"; t[57]="BA"; t[58]="BF"; t[59]="BV"; t[60]="BS"; t[61]="BF"; t[62]="BA"; t[63]="BK";
    return t;
}
```
