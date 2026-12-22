# athenaarena.js — attack() (satır 324)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function attack(B, side, kind)
{
    var A = B[side], D = B[other(side)];
    var roll = rnd(1, 20);
    var acc = roll + Math.floor(A.atk / 3) + (A.fo ? 3 : 0) + (kind === "pow" ? -2 : 0) + (kind === "spc" ? 4 : 0);
    var dodge = 10 + Math.floor(D.spd / 2) + (D.df ? 2 : 0);
    var label = kind === "spc" ? "\u00d6ZEL G\u00dc\u00c7" : (kind === "pow" ? "G\u00fc\u00e7l\u00fc sald\u0131r\u0131" : "Sald\u0131r\u0131");

    if (kind === "pow") A.en -= 25;

    if (kind === "spc")
    {
        A.en -= 40;
        A.sp = 3;
    }

    var hit = roll !== 1 && (roll === 20 || acc >= dodge);

    if (!hit)
    {
        blog(B, A.cn + " " + label + ": zar " + roll + " (" + acc + ") kar\u015f\u0131 " + dodge + " \u2192 ISKA!", "y");
        A.fo = 0;

        return;
    }

    var base = Math.floor(A.atk / 2) + rnd(1, 8) + (A.fo ? 2 : 0);

    if (kind === "pow") base = Math.round(base * 1.5);
    if (kind === "spc") base = base * 2;

    var crit = roll === 20;

    if (crit) base = Math.round(base * 1.75);

    var effDef = D.def * (D.df ? 1.5 : 1) * (kind === "spc" ? 0.5 : 1);
    var dmg = Math.max(1, Math.round(base - effDef / 3));

    D.hp = Math.max(0, D.hp - dmg);
    A.fo = 0;

    blog(B, A.cn + " " + label + ": zar " + roll + " (" + acc + ") kar\u015f\u0131 " + dodge + " \u2192 " + (crit ? "KR\u0130T\u0130K! " : "\u0130SABET! ") + dmg + " hasar",
         crit ? "p" : (kind === "spc" ? "p" : "r"));
}
```
