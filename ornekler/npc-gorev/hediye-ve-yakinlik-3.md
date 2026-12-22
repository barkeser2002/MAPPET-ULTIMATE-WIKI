# Örnek: Hediye ve yakınlık

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](hediye-ve-yakinlik-2.md) · [sonraki](hediye-ve-yakinlik-4.md)

## Kod (devamı)

```javascript
function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var on = "yakinlik." + npc.getNpcId();
    var el = p.getMainItem();

    if (!el || el.isEmpty())
    {
        var kalp = kalpSayisi(st.getNumber(on));

        soyle(p, SOZLER[Math.min(kalp, SOZLER.length - 1)]);
        p.sendActionBar(kalpler(kalp));
        return;
    }

    var bugun = Math.floor(Date.now() / 86400000);

    if (st.getNumber(on + ".gun") !== bugun)
    {
        st.setNumber(on + ".gun", bugun);
        st.setNumber(on + ".adet", 0);
    }

    if (st.getNumber(on + ".adet") >= GUNLUK_SINIR)
    {
        soyle(p, "Bugün yeterince şımarttın beni, yarın gel.");
        return;
    }

    var kimlik = String(el.getItem().getId());
    var ozel = HEDIYELER.hasOwnProperty(kimlik);

    if (!ozel && el.getMaxCount() === 1)                // kılıç, zırh gibi eşyalar yanlışlıkla gitmesin
    {
        soyle(p, "Bunu alamam, sana lazım olur.");
        return;
    }

    var h = ozel ? HEDIYELER[kimlik] : DIGER;
    var once = kalpSayisi(st.getNumber(on));

    if (el.getCount() > 1)
    {
        el.setCount(el.getCount() - 1);
        p.setMainItem(el);
    }
    else p.setMainItem(mappet.createItem("minecraft:air"));

    st.add(on + ".adet", 1);
    st.setNumber(on, Math.max(0, Math.min(EN_COK_KALP * KALP_PUANI, st.getNumber(on) + h.puan)));

    soyle(p, h.soz);
    efekt(c, npc, h.puan > 0);
    seviyeAtladi(p, st, on, once, kalpSayisi(st.getNumber(on)));
}
```
