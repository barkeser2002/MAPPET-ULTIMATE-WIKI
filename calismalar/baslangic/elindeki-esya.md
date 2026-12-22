# Çalışma B13: Elindeki eşyayı tanı

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](elindeki-esya-2.md)

**Düzey:** başlangıç · **Süre:** 15 dk · **Önce oku:** [eşya oluşturma](../../rehberler/envanter/esya-olusturma.md)

## Görev

Oyuncunun elindeki eşyayı tarif eden bir script yaz:

- Kimliği, adedi ve görünen adı yazsın. El boşsa bunu söylesin.
- Açıklama satırları varsa altına sıralasın.
- Eşya bir elmas kılıçsa ve kırılmaz değilse, 5 seviye karşılığında kırılmaz yapsın.

## İpuçları

- `p.getMainItem()` hiçbir zaman `null` vermez; boş elde `isEmpty()` doğru olan bir eşya verir.
- Kimlik eşya yığınında değil, onun `getItem()` nesnesindedir: `esya.getItem().getId()`.
- `getLoreList()` Java listesidir.

## Çözüm

```javascript
var BEDEL = 5;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var esya = p.getMainItem();

    if (esya.isEmpty())
    {
        p.send("§7Elin boş.");
        return;
    }

    var id = String(esya.getItem().getId());
    var satirlar = esya.getLoreList();

    p.send("§f" + esya.getDisplayName() + " §7x" + esya.getCount() + " §8(" + id + ")");

    for (var i = 0; i < satirlar.size(); i++)
    {
        p.send("  §8| " + satirlar.get(i));
    }

    if (id === "minecraft:diamond_sword" && !esya.isUnbreakable()) guclendir(p, esya);
}

function guclendir(p, esya)
{
    if (p.getXpLevel() < BEDEL)
    {
        p.send("§cKırılmaz yapmak için " + BEDEL + " seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - BEDEL, 0);

    if (!esya.hasData()) esya.setData(mappet.createCompound());     // düz eşyada etiket yoktur

    esya.setUnbreakable(true);
    p.setMainItem(esya);
    p.send("§aKılıcın artık kırılmaz.");
}
```
