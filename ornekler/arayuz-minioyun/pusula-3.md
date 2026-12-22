# Örnek: Pusula şeridi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](pusula-2.md) · [sonraki](pusula-4.md)

## Kod (devam)

```javascript
function isaretle(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates(), k = p.getPosition();

    if (st.has("pusula_hedef")) { st.reset("pusula_hedef"); p.send("§7İşaret silindi."); return; }

    st.setString("pusula_hedef", Math.floor(k.x) + "," + Math.floor(k.z));
    p.send("§eBu nokta işaretlendi: §f" + Math.floor(k.x) + ", " + Math.floor(k.z));
}

function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var st = p.getStates();

    if (st.getNumber("pusula_acik") !== 1 || st.getNumber("pusula_jeton") !== jeton) return;

    p.sendActionBar(serit(p, st.getString("pusula_hedef")));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton); });
}
```
