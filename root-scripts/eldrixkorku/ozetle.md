# eldrixkorku.js — ozetle() (satır 1824)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozetle(ey)
{
    var p = ey.p || {};
    var t = ey.t;
    var s = "";

    if (t === "golge") s = "Gölge: " + (kirp(p.host) !== "" ? "giydir " + kirp(p.host) : p.morf) + (kirp(p.skin) !== "" ? " [" + kisalt(kirp(p.skin), 12) + "]" : "");
    else if (t === "ses") s = "Ses: " + (kirp(p.ozel) !== "" ? kirp(p.ozel) : p.ses);
    else if (t === "blok") s = "Blok: " + p.blok + " " + SEKILLER[Math.round(say(p.sekil, 0))];
    else if (t === "mesaj") s = "Mesaj: " + TURLER[Math.round(say(p.tur, 0))] + " " + p.mesaj;
    else if (t === "ekran") s = "Ekran: " + p.sahne;
    else if (t === "etki") s = "Etki: " + p.etki;
    else if (t === "parcacik") s = "Parçacık: " + p.parcacik;
    else s = t;

    return s;
}
```
