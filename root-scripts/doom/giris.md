# doom.js — giris() (satır 3292)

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
        otoTus(c);

        if (!modAcik(p) || !yetkili(p))
        {
            tusBypass(p, false);
            morphCikar(p);

            // Mod acikken sunucu kapandiysa yedekte kalan hotbar geri gelir
            try { cubukGeriYukle(p); } catch (e1) { hataYaz("giris", e1); }

            return;
        }

        var r = rtAl(p);

        if (!donguCanli(r)) baslat(c, p);
        else
        {
            tusBypass(p, true);
            hudAc(p, r);
            secimHudAc(p, r);
        }
    }
    catch (err) { hataYaz("giris", err); }
}
```
