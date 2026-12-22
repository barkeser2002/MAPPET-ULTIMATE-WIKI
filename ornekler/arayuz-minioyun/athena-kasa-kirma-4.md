# Örnek: Athena kasa kırma

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](athena-kasa-kirma-3.md) · [sonraki](athena-kasa-kirma-5.md)

## Kod (devam)

```javascript
// Doğru yerdeki ve yanlış yerdeki rakamları sayar. Her rakam bir kez eşleşir.
function karsilastir(sifre, tahmin)
{
    var yerinde = 0, baska = 0, kalanS = [], kalanT = [], i;

    for (i = 0; i < sifre.length; i++)
    {
        if (sifre[i] === tahmin[i]) yerinde++;
        else { kalanS.push(sifre[i]); kalanT.push(tahmin[i]); }
    }

    for (i = 0; i < kalanT.length; i++)
    {
        var k = kalanS.indexOf(kalanT[i]);

        if (k >= 0) { baska++; kalanS.splice(k, 1); }
    }

    return { yerinde: yerinde, baska: baska };
}

function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), ad = String(p.getName()), s = oku(ad), ui = p.getAthenaUI();
    var id = String(c.getValue("id"));

    if (!s || s.bitti) return;

    if (id === "dene") dene(c, p, ui, s);
    else
    {
        var i = Number(id.substring(5)), yon = id.indexOf("arti") === 0 ? 1 : -1;

        s.secim[i] = (s.secim[i] - 1 + yon + RAKAM) % RAKAM + 1;     // 6'dan sonra 1, 1'den önce 6
        ui.text("r_" + i, String(s.secim[i]));
        p.playStaticSound("minecraft:block.note.hat", 0.4, 1 + s.secim[i] * 0.1);
    }

    yaz(ad, s);
}
```
