# Örnek: Dedektif görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](dedektif-gorevi-2.md) · [sonraki](dedektif-gorevi-4.md)

## Kod (devamı)

```javascript
function bul(p, id)
{
    var st = p.getStates();

    if (st.has(OLAY + ".iz." + id)) return;                 // iki el için iki kez gelen tıklama da burada durur

    st.setNumber(OLAY + ".iz." + id, 1);
    p.send("§e✎ Deftere yazıldı: §f" + IPUCLARI[id].ad + " §8(" + kacTane(st) + "/" + sayisi(IPUCLARI) + ")");
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1);
}
```
