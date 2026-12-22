# NPCPolat.js — beyazListe() (satır 762)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  SALDIRMAYACAKLAR LİSTESİ
// ---------------------------------------------------
function beyazListe(player)
{
    var raw = String(player.getStates().getString(KEY_BEYAZ));
    var out = [];

    if (raw.length > 0)
    {
        var p = raw.split(";");

        for (var i = 0; i < p.length; i++)
        {
            if (p[i].length > 0) out.push(p[i]);
        }
    }

    return out;
}
```
