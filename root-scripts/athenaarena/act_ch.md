# athenaarena.js — act_ch() (satır 1973)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](act_ch-2.md)

```javascript
function act_ch(X, a)
{
    var st = X.st;
    var verb = a[1];
    var now = X.now;

    if (verb === "cancel" || verb === "rej")
    {
        var c0 = jget(st, NS + "c." + a[2], null);

        if (!c0) return res(false, "Bu meydan okuma art\u0131k yok.");

        if (verb === "cancel" && c0.from.uid !== X.uid) return res(false, "Bu meydan okuma sana ait de\u011fil.");
        if (verb === "rej" && c0.to.uid !== X.uid) return res(false, "Bu meydan okuma sana y\u00f6neltilmemi\u015f.");

        st.reset(NS + "c." + c0.id);

        if (verb === "rej") athNotify(X.c, c0.from.uid, X.name + " meydan okuman\u0131 reddetti.", "red");

        bump(c0.from.uid);
        bump(c0.to.uid);

        return res(true, verb === "rej" ? "Meydan okuma reddedildi." : "Meydan okuma iptal edildi.");
    }

    if (verb === "send")
    {
        var tuid = a[2];
        var mode = a[3];

        if (!MODES[mode]) return res(false, "Ge\u00e7ersiz mod.");
        if (tuid === X.uid) return res(false, "Kendine meydan okuyamazs\u0131n.");

        var target = onlinePlayer(X.c, tuid);

        if (!target) return res(false, "Oyuncu \u00e7evrimd\u0131\u015f\u0131.");
        if (liveBattle(st, X.uid)) return res(false, "Zaten devam eden bir ma\u00e7\u0131n var.");
        if (liveBattle(st, tuid)) return res(false, "Rakip \u015fu anda bir ma\u00e7ta.");

        var chs = challengesAll(st, now);
```
