# kaosparcalama.js — kurbanAdim() (satır 641)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kurbanAdim-2.md)

```javascript
// bir kurban\u0131n bir ad\u0131m\u0131; false = bitti
function kurbanAdim(c, p, h, w, rec, now, tt)
{
    var f = faz(rec, now);
    var ph = f.ph, k = f.k;
    var hp = 1;

    try { hp = Number(h.getHp()); } catch (err) { }

    // \u00f6len hedef: par\u00e7alar bir s\u00fcre kal\u0131p solar
    if (hp <= 0 && !rec.olu) { rec.olu = now; }

    if (rec.olu)
    {
        if (now - rec.olu > 4000) return false;

        parcalariCiz(w, rec, 3, 0, tt, 1.0 - (now - rec.olu) / 4000);
        kanSis(w, rec, tt);

        return true;
    }

    // faz de\u011fi\u015fimi / tek seferlik olaylar
    if (ph !== rec.ph)
    {
        rec.ph = ph;
        rec.pt = now;
        fazGirisi(c, p, h, w, rec, ph, now);
    }

    var x = rec.x, z = rec.z, y;

    if (ph === 0)
    {
        y = rec.y0 + AYAR.kaldirma * ease(k);
        rec.yTut = y;
        titre(h, rec, 5 * k);
        konumKilit(h, x, y, z);
    }
    else if (ph === 1)
    {
        y = rec.y0 + AYAR.kaldirma + Math.sin(tt * 0.1) * 0.06;
        rec.yTut = y;
        titre(h, rec, 7);
        konumKilit(h, x, y, z);
        kopmaAdimi(p, h, w, rec, now, tt, k);
    }
    else if (ph === 2)
    {
        y = lerp(rec.y0 + AYAR.kaldirma, rec.gy, k * k);
        konumKilit(h, x, y, z);
    }
    else if (ph === 3)
    {
        konumKilit(h, x, rec.gy, z);
        yerdeAdimi(c, p, h, w, rec, now, tt);
    }
    else
    {
        // toparlanma: par\u00e7alar geri u\u00e7ar
        var yy = lerp(rec.gy, rec.y0, 0);

        konumKilit(h, x, rec.gy, z);

        if (k >= 1)
        {
            toparlandi(w, rec, h);

            return false;
        }
    }
```
