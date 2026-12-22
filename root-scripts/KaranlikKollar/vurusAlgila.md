# KaranlikKollar.js — vurusAlgila() (satır 536)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Etraftaki varlıkların canını izler; canı düşen VE baktığım varlığı (varsa) döndürür.
// Fırlatılmakta olan ve fırlatma sonrası kilit süresindeki varlıklar yok sayılır.
function vurusAlgila(p, world, pos, durum, tick)
{
    var liste = world.getEntities(pos.x, pos.y + 1, pos.z, HIT_YARICAP);
    var n = listeBoy(liste);
    var yeni = {};
    var bulunan = null;

    for (var i = 0; i < n; i++)
    {
        var e = listeAl(liste, i);

        if (!e || e.isSame(p) || !e.isLivingBase()) continue;

        var id = String(e.getUniqueId());
        var hp = Number(e.getHp());

        yeni[id] = hp;

        var eski = durum.hp[id];

        if (bulunan !== null || eski === undefined || hp >= eski - 0.001) continue;
        if (durum.uctayor[id]) continue;
        if (durum.engel[id] !== undefined && tick < durum.engel[id]) continue;
        if (durum.son[id] !== undefined && tick - durum.son[id] <= 6) continue;

        if (bakiyorMu(p, e) || konidemi(p, e)) bulunan = e;
    }

    durum.hp = yeni;

    return bulunan;
}
```
