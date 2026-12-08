# doom.js — botAdim() (satır 2808)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](botAdim-2.md)

```javascript
// 10 tick'te bir calisir
function botAdim(c, p, r, w)
{
    if (r.botlar.length === 0) return;

    var sahip = govde(p), ayak = konum(p);
    var hedef = botHedef(p, r, w, sahip);

    for (var i = r.botlar.length - 1; i >= 0; i--)
    {
        var b = r.botlar[i];
        var hp = 0;

        try { hp = Number(b.e.getHp()); } catch (err) { hp = 0; }

        if (hp <= 0 || r.t >= b.bitis)
        {
            botSil(w, b, true);
            r.botlar.splice(i, 1);

            continue;
        }

        var q = govde(b.e);

        // Cok geride kaldi: sahibinin yanina isinla
        if (mesafe(q, sahip) > 28)
        {
            var yer = yerAyarla(w, nokta(ayak.x + rnd(-2, 2), ayak.y, ayak.z + rnd(-2, 2)));

            try { b.e.setPosition(yer.x, yer.y, yer.z); } catch (e2) {}

            q = nokta(yer.x, yer.y + 0.9, yer.z);
            par(w, "portal", q.x, q.y, q.z, 16, 0.3, 0.6, 0.3, 0.3);
        }

        var mevcut = null;

        try { mevcut = b.e.getTarget(); } catch (e3) { mevcut = null; }

        if (!hedef)
        {
            // Sahibine ya da baska bir bota donmesin
            try { if (mevcut && (mevcut.isSame(p) || botMu(r, mevcut))) b.e.setTarget(null); } catch (e4) {}

            continue;
        }

        try { if (!mevcut || !mevcut.isSame(hedef)) b.e.setTarget(hedef); } catch (e5) {}

        // Enerji atisi: yaklasik saniyede bir, 18 blok icinde ve gorus hattinda
        if (r.t < b.atis) continue;

        var hq = govde(hedef);
        var el = nokta(q.x, q.y + 0.4, q.z);

        if (mesafe(el, hq) > 18 || !gorusVar(w, el, hq)) continue;

        b.atis = r.t + 20 + Math.floor(rnd(0, 10));
        cizgi(w, RENK.yesil, el, hq, 0.5, 24);
        kure(w, RENK.acik, hq, 0.3, 5);
```
