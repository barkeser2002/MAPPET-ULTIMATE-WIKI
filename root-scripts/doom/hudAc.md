# doom.js — hudAc() (satır 1014)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudAc(p, r)
{
    r.hudAcik = false;
    r.hudSon = "";
    r.hudSahne = "";
    r.hudGrafik = false;
    r.hudCubuk = [-1, -1];

    if (!hudIstek(p)) return;

    var adaylar = [];

    if (CFG.hudGrafik && CFG.hudSahne && dokuHazir()) adaylar.push([CFG.hudSahne, true]);
    if (CFG.hudSahneYazi) adaylar.push([CFG.hudSahneYazi, false]);

    for (var i = 0; i < adaylar.length && !r.hudAcik; i++)
    {
        try { r.hudAcik = p.setupHUD(adaylar[i][0]) !== false; } catch (err) { r.hudAcik = false; }

        if (r.hudAcik)
        {
            r.hudSahne = adaylar[i][0];
            r.hudGrafik = adaylar[i][1];
        }
    }

    if (!r.hudAcik && adaylar.length && !r.hudDeneme)
    {
        r.hudDeneme = true;
        p.send(CFG.onek + "HUD sahnesi bulunamadi (world/mappet/huds/); enerji aksiyon cubugunda gosterilecek.");
    }
}
```
