# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](eriyen-zemin-3.md) · [sonraki](eriyen-zemin-5.md)

## Kod (devam)

```javascript
// Her tick'te bir kat koyar. Kayıttaki koordinatları kullanır: ayarlar değişse de doğru yeri onarır.
function onar(c, k)
{
    var st = c.getServer().getStates(), ham = String(st.getString("eriyen_zemin") || "");

    if (ham === "") return;

    var d = JSON.parse(ham), a = d.alan, w = c.getServer().getWorld(d.boyut), i = k * (a[2] - a[0] + 1) * (a[3] - a[1] + 1), durum = [];

    for (var t = 0; t < d.tur.length; t++)
    {
        var parca = d.tur[t].split("|");

        durum.push(mappet.createBlockState(parca[0], Number(parca[1])));
    }

    for (var x = a[0]; x <= a[2]; x++) for (var z = a[1]; z <= a[3]; z++)
    {
        var b = durum[d.blok[i++]];

        w.setBlock(b, x, d.kat[k], z);

        // Yakında kimse yoksa bölge yüklü değildir ve blok konmaz: kaydı silme, sonra yeniden denensin
        if (!b.isAir() && w.getBlock(x, d.kat[k], z).isAir()) return;
    }

    if (k + 1 < d.kat.length) c.scheduleScript(1, function (y) { onar(y, k + 1); });
    else st.reset("eriyen_zemin");           // onarım bitti, kayda gerek yok
}

/* ---- Oyun ---- */

function icerde(p)
{
    var k = p.getPosition();

    return p.getDimension() === BOYUT && k.x >= X1 && k.x < X2 + 1 && k.z >= Z1 && k.z < Z2 + 1 && k.y > DUSUS_Y && k.y < KAT[0] + 10;
}
```
