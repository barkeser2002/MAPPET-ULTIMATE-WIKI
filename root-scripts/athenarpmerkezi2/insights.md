# athenarpmerkezi2.js — insights() (satır 947)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](insights-2.md)

```javascript
// ---------------------------------------------------------------- Athena Asistan (kural tabanli iceri gorusler)
// Gercek bir yapay zeka degildir; talebi tarayip personeli yonlendiren sezgisel kurallar kullanir.
function insights(all, t)
{
    var out = [];
    var i, n, closed, open;

    if (isOverdue(t)) out.push({ k: "warn", x: "Bu talep " + ago(t.c) + "dir yan\u0131t bekliyor (SLA a\u015f\u0131ld\u0131)." });

    if (t.ty === "report")
    {
        n = 0;
        closed = 0;

        for (i = 0; i < all.length; i++)
        {
            var o = all[i];

            if (o.id === t.id || o.ty !== "report") continue;
            if (lower(o.f.hedef) !== lower(t.f.hedef)) continue;

            n++;

            if (o.st === "done") closed++;
        }

        if (n >= 2) out.push({ k: "warn", x: t.f.hedef + " i\u00e7in " + n + " ba\u015fka \u015fikayet var (" + closed + " \u00e7\u00f6z\u00fcld\u00fc). Tekrarlayan ihlal olabilir." });
        else if (n === 1) out.push({ k: "info", x: t.f.hedef + " i\u00e7in 1 ba\u015fka \u015fikayet kayd\u0131 var." });
        else out.push({ k: "ok", x: t.f.hedef + " i\u00e7in \u00f6nceki \u015fikayet yok." });
```
