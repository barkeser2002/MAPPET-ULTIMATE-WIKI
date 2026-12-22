# Örnek: Element asası

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](element-asasi-2.md) · [sonraki](element-asasi-4.md)

```javascript
function element(p)
{
    return ELEMENTLER[p.getStates().getNumber("asa_element") % ELEMENTLER.length];
}

// Mana için döngü yok: son yazılan değer ve geçen süreden hesaplanır
function manaOku(p)
{
    var st = p.getStates();

    if (!st.has("asa_zaman")) return AYAR.mana;

    var gecen = (Date.now() - st.getNumber("asa_zaman")) / 1000;

    return Math.min(AYAR.mana, st.getNumber("asa_mana") + gecen * AYAR.dolma);
}

function manaYaz(p, deger)
{
    p.getStates().setNumber("asa_mana", deger);
    p.getStates().setNumber("asa_zaman", Date.now());
}

function goster(p)
{
    var el = element(p), mana = manaOku(p);

    p.sendActionBar(el.ad + " §8| " + cubuk(mana / AYAR.mana, 25, el.kod) + " §7" + Math.floor(mana));
}

// ---- Ateş: kavis çizen top ----

function atesTopu(c, p, el)
{
    var yon = p.getLook();

    ses(p.getWorld(), "entity.blaze.shoot", goz(p), 1, 0.8);
    atesUc(c, String(p.getName()), ileri(goz(p), yon, 1), { x: yon.x * 1.3, y: yon.y * 1.3 + 0.1, z: yon.z * 1.3 }, el, 0);
}
```
