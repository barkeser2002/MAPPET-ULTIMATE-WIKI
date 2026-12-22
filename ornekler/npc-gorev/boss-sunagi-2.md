# Örnek: Boss sunağı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](boss-sunagi.md) · [sonraki](boss-sunagi-3.md)

## Kod (devamı)

```javascript
function sunak(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) === "off") return;
    if (c.getValue("x") !== SUNAK.x || c.getValue("y") !== SUNAK.y || c.getValue("z") !== SUNAK.z) return;

    c.cancel();                                             // sunak bloğunun kendi işi (ör. sandık) açılmasın

    var st = c.getServer().getStates();
    var kalan = st.getNumber("sunak.hazir") - Date.now();
    var kimlik = String(st.getString("sunak.boss"));

    if (mappet.get("sunak.sayim") === true) return;
    if (kimlik && c.getServer().getEntity(kimlik)) { p.sendActionBar("§c" + BOSS_ADI + " zaten uyanık!"); return; }
    if (kalan > 0) { p.sendActionBar("§7Sunak soğuyor: " + sure(kalan)); return; }

    var el = p.getMainItem();

    if (!el || el.isEmpty() || String(el.getItem().getId()) !== ANAHTAR.id || el.getCount() < ANAHTAR.adet)
    {
        p.sendActionBar("§7Sunak " + ANAHTAR.adet + " " + ANAHTAR.ad + " istiyor.");
        return;
    }

    if (el.getCount() === ANAHTAR.adet) p.setMainItem(mappet.createItem("minecraft:air"));
    else { el.setCount(el.getCount() - ANAHTAR.adet); p.setMainItem(el); }

    mappet.set("sunak.sayim", true);
    mappet.set("sunak.kalan", SAYIM_SN);
    c.send("§4✹ §c" + p.getName() + " sunağı yaktı. " + BOSS_ADI + " uyanıyor!");
    sayim(c);
}
```
