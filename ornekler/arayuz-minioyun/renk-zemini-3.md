# Örnek: Renk zemini

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](renk-zemini-2.md) · [sonraki](renk-zemini-4.md)

## Kod (devam)

```javascript
/* ---- Eski zemini saklama ve geri koyma ---- */

function sakla(c)
{
    var w = dunya(c), boy = KARO * KARO_BOY, blok = [];

    for (var x = 0; x < boy; x++) for (var z = 0; z < boy; z++)
    {
        var b = w.getBlock(X + x, Y, Z + z);

        blok.push(b.getBlockId() + "|" + b.getMeta());
    }

    // Durumlar dünyayla birlikte kaydedilir: oyun yarıda kesilse de eski zemin kaybolmaz
    c.getServer().getStates().setString("renkzemin_eski", JSON.stringify({ boyut: BOYUT, x: X, y: Y, z: Z, boy: boy, blok: blok }));
}

// Kayıt yoksa ya da onarım bittiyse true. Bölge yüklü değilse false döner ve kaydı silmez.
function geriKoy(c)
{
    var st = c.getServer().getStates(), ham = String(st.getString("renkzemin_eski") || "");

    if (ham === "") return true;

    var d = JSON.parse(ham), w = c.getServer().getWorld(d.boyut), hazir = {};

    for (var i = 0; i < d.blok.length; i++)
    {
        var ad = d.blok[i], x = d.x + Math.floor(i / d.boy), z = d.z + i % d.boy;

        if (!hazir[ad]) hazir[ad] = mappet.createBlockState(ad.split("|")[0], Number(ad.split("|")[1]));

        w.setBlock(hazir[ad], x, d.y, z);

        if (!hazir[ad].isAir() && w.getBlock(x, d.y, z).isAir()) return false;
    }

    st.reset("renkzemin_eski");
    return true;
}

/* ---- Oyun ---- */

function icerde(p)
{
    var k = p.getPosition(), boy = KARO * KARO_BOY;

    return p.getDimension() === BOYUT && k.x >= X && k.x < X + boy && k.z >= Z && k.z < Z + boy && k.y > Y && k.y < Y + 10;
}
```
