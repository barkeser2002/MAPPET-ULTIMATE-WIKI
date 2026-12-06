# Çalışma O7: Şarjlı hasar kalkanı

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](hasar-kalkani.md) · [sonraki](hasar-kalkani-3.md)

## Çözüm

```javascript
var SARJ = 3, SURE_MS = 20000;

function ac(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    st.setNumber("kalkan_sarj", SARJ);
    st.setNumber("kalkan_bitis", Date.now() + SURE_MS);
    p.sendActionBar("§bKalkan hazır: §f" + SARJ + " vuruş");
}

function main(c)
{
    var kurban = c.getSubject();

    if (!kurban || !kurban.isPlayer()) return;

    var st = kurban.getStates();
    var sarj = st.getNumber("kalkan_sarj");

    if (sarj <= 0) return;                              // kalkanı yok: en sık durum, en önce
    if (Date.now() > st.getNumber("kalkan_bitis")) { kapat(st); return; }
    if (!c.getValue("attacker")) return;                // çevre hasarı: karışma

    c.cancel();
    sarj -= 1;

    var pos = kurban.getPosition();

    c.getWorld().playSound("minecraft:item.shield.block", pos.x, pos.y, pos.z, 1, 1);

    if (sarj > 0)
    {
        st.setNumber("kalkan_sarj", sarj);
        kurban.sendActionBar("§bKalkan: §f" + sarj + " vuruş kaldı");
    }
    else
    {
        kapat(st);
        kurban.sendActionBar("§cKalkan kırıldı");
    }
}

function kapat(st)
{
    st.reset("kalkan_sarj");
    st.reset("kalkan_bitis");
}
```
