# Örnek: Hazine sandığı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](hazine-sandigi.md) · [sonraki](hazine-sandigi-3.md)

## Kod (devam)

```javascript
function oku(st, anahtar, yoksa)
{
    var ham = String(st.getString(anahtar));

    return ham ? JSON.parse(ham) : yoksa;
}

function yaz(st, anahtar, deger)
{
    st.setString(anahtar, JSON.stringify(deger));
}

function blokId(w, x, y, z)
{
    var b = w.getBlock(x, y, z);

    return b === null ? HAVA : String(b.getBlockId());
}

// Yüklü olmayan yerde bütün bloklar hava görünür: üç bloktan biri doluysa alan yüklüdür
function yuklu(w, yer)
{
    return [yer.y, yer.y - 1, 0].some(function (y) { return blokId(w, yer.x, y, yer.z) !== HAVA; });
}

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}

function main(c)
{
    var sunucu = c.getServer(), st = sunucu.getStates(), w = sunucu.getWorld(0), simdi = Date.now();

    eskileriKaldir(st, w);

    var h = oku(st, KAYIT, null);

    if (h) { izle(c, st, w, h, simdi); return; }

    if (!st.has("rp_hazine_an")) st.setNumber("rp_hazine_an", simdi);
    if (simdi - st.getNumber("rp_hazine_an") < ARA_DK * 60000 || sunucu.getAllPlayers().size() === 0) return;

    var yer = YERLER[Math.floor(Math.random() * YERLER.length)];

    st.setNumber("rp_hazine_an", simdi);
    yaz(st, KAYIT, { x: yer.x, y: yer.y, z: yer.z, bitis: simdi + OMUR_DK * 60000, kondu: false, acan: "" });
    duyur(c, "§6Bir hazine sandığı belirdi! §eİpucu: §f" + yer.ipucu + " §7(" + OMUR_DK + " dakika)");
}
```
