# HasarAlmamaPolat.js — mermidenKac() (satır 398)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](mermidenKac-2.md)

```javascript
// Sana gelen mermi var mı? Varsa yana kaçar ve true döner.
function mermidenKac(c, p, st)
{
    if (p.getGameMode() === 3)
    {
        return false; // izleyici
    }

    var simdi = Date.now();

    if (simdi - st.getNumber(K_MERMI_SON) < MERMI_BEKLEME_MS)
    {
        return false;
    }

    var pp = p.getPosition();
    var world = p.getWorld();
    var yakinlar = world.getEntities(pp.x, pp.y + 1, pp.z, MERMI_TARAMA);
    var tehdit = null;

    for (var i = 0; i < yakinlar.length; i++)
    {
        var e = yakinlar[i];

        if (!e || e.isSame(p) || !mermiAdayiMi(e))
        {
            continue;
        }

        var t = mermiTehdidi(p, e);

        if (t !== null)
        {
            tehdit = t;

            break;
        }
    }

    if (tehdit === null)
    {
        return false;
    }

    var ilkYon = st.getNumber(K_MERMI_YON) >= 0 ? 1 : -1;
    var yonler = kacisYonleri(tehdit, ilkYon);
    var mesafeler = [MERMI_MESAFE, MERMI_MESAFE * 0.6];

    for (var m = 0; m < mesafeler.length; m++)
    {
        for (var j = 0; j < yonler.length; j++)
        {
            var x = pp.x + yonler[j][0] * mesafeler[m];
            var z = pp.z + yonler[j][1] * mesafeler[m];
            var ortaX = pp.x + yonler[j][0] * mesafeler[m] * 0.5;
            var ortaZ = pp.z + yonler[j][1] * mesafeler[m] * 0.5;

            // Yol boş, varış boş ve altında zemin olmalı
            if (!bosMu(world, ortaX, pp.y, ortaZ) || !bosMu(world, x, pp.y, z) || !zeminVarMi(world, x, pp.y, z))
            {
                continue;
            }
```
