# Örnek: Görev motoru

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](gorev-motoru-2.md) · [sonraki](gorev-motoru-4.md)

## Kod (devamı)

```javascript
function aktif(p)
{
    var ham = String(p.getStates().getString("motor.aktif"));

    return ham ? JSON.parse(ham) : {};
}

function yaz(p, a) { p.getStates().setString("motor.aktif", JSON.stringify(a)); }
function bitti(p, id) { return p.getStates().getNumber("motor.bitti." + id) === 1; }

function alinabilir(p, id)
{
    var g = GOREVLER[id], kos = g.onkosul || [];

    if (bitti(p, id) || aktif(p)[id]) return false;

    for (var i = 0; i < kos.length; i++) if (!bitti(p, kos[i])) return false;

    return true;
}

function ilerleme(p, h, kayitli)
{
    return h.tur === "topla" ? Math.min(h.adet, esyaSay(p, h.esya)) : kayitli;
}

function tamam(p, id, a)
{
    var h = GOREVLER[id].hedefler;

    for (var i = 0; i < h.length; i++) if (ilerleme(p, h[i], a[id][i] || 0) < (h[i].adet || 1)) return false;

    return true;
}

// Uyan hedefi 1 artırır. uyar(h): bu olay bu hedefi ilgilendiriyor mu?
function artir(p, uyar)
{
    var a = aktif(p), degisti = null;

    for (var id in a)
    {
        if (!GOREVLER[id]) continue;                        // görev tablodan silinmiş

        var h = GOREVLER[id].hedefler;

        for (var i = 0; i < h.length; i++)
        {
            if ((a[id][i] || 0) >= (h[i].adet || 1) || !uyar(h[i])) continue;

            a[id][i] = (a[id][i] || 0) + 1;
            degisti = h[i];
            p.sendActionBar("§e" + h[i].yazi + " §f" + a[id][i] + "/" + (h[i].adet || 1));

            if (tamam(p, id, a)) p.send("§a✔ " + GOREVLER[id].ad + ": hedefler tamam, teslim edebilirsin.");
        }
    }

    if (degisti) yaz(p, a);

    return degisti;
}

/* Tetikleyiciler */
```
