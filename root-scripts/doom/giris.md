# doom.js — giris() (satır 1215)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// player_login / player_respawn: kalan ucus iznini geri alir; mod aciksa donguyu ve HUD'i geri getirir
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    try
    {
        ucusArtigi(c, p);

        if (!modAcik(p) || !yetkili(p))
        {
            tusBypass(p, false);

            return;
        }

        var r = rtAl(p);

        if (!donguCanli(r)) baslat(c, p);
        else
        {
            tusBypass(p, true);
            hudAc(p, r);
        }
    }
    catch (err) { hataYaz("giris", err); }
}
```
