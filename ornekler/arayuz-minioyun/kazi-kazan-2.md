# Örnek: Kazı kazan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](kazi-kazan.md) · [sonraki](kazi-kazan-3.md)

## Kod (devam)

```javascript
// sans: 100 kartta ortalama kaç kez çıkar. Toplam 100'den azsa kalanı boş karttır.
var ODUL = [
    { ad: "Elmas",  renk: "§b", isaret: "◆", esya: "minecraft:diamond",      adet: 2, sans: 3 },
    { ad: "Altın",  renk: "§e", isaret: "●", esya: "minecraft:gold_ingot",   adet: 4, sans: 10 },
    { ad: "Demir",  renk: "§f", isaret: "■", esya: "minecraft:iron_ingot",   adet: 6, sans: 17 },
    { ad: "Ekmek",  renk: "§6", isaret: "▲", esya: "minecraft:bread",        adet: 8, sans: 25 }
];
var KARE = 40;

// Oyuncu durumunda saklanır: ödenmiş kart sunucu yeniden başlasa da kaybolmaz
function oku(p)
{
    var ham = String(p.getStates().getString("kazi_kart") || "");

    return ham === "" ? null : JSON.parse(ham);
}

function yaz(p, s) { p.getStates().setString("kazi_kart", JSON.stringify(s)); }

// Envanterden bir bilet eksiltir, yoksa false döner
function biletAl(p)
{
    if (BILET === "") return true;

    var env = p.getInventory();

    for (var i = 0; i < env.size(); i++)
    {
        var e = env.getStack(i);

        if (e.isEmpty() || String(e.getItem().getId()) !== BILET) continue;

        e.setCount(e.getCount() - 1);
        env.setStack(i, e);
        return true;
    }

    return false;
}
```
