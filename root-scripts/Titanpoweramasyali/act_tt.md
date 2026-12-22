# Titanpoweramasyali.js — act_tt() (satır 815)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_tt(X, a)
{
    if (!isAuth(X.cf, X.name)) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");

    if (a[1] === "toggle")
    {
        var on = !isOn(X.st);

        toggleTo(X.c, X.p, on);

        return res(true, "Titan Power " + (on ? "A\u00c7ILDI" : "KAPATILDI") + ".");
    }

    if (a[1] === "refresh") return;

    if (a[1] === "calib")
    {
        jset(X.st, NS + "calib", {until: nowMs() + 60000});

        return res(true, "Kalibrasyon ba\u015flad\u0131: 60 sn i\u00e7inde bir mob'a yumruk at.");
    }

    if (a[1] === "test")
    {
        var r = runCmd(X.c, X.cf, X.name, "");

        logAdd(X.st, r.r >= 1 ? "fire" : "fail", X.name, "(test)", "komut sonucu: " + r.r);

        return res(r.r >= 1, r.r >= 1 ? "Komut \u00e7al\u0131\u015ft\u0131 (sonu\u00e7 " + r.r + ")." : "Komut hata verdi (sonu\u00e7 " + r.r + "). Komutu kontrol et.");
    }
}
```
