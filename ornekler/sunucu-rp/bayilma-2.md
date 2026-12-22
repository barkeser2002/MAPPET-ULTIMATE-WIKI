# Örnek: Bayılma ve ilk yardım

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](bayilma.md) · [sonraki](bayilma-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject(), vuran = c.getObject();

    if (vuran && vuran.isPlayer() && baygin(vuran)) { c.cancel(); return; }        // baygın vuramaz
    if (!p || !p.isPlayer()) return;

    var olumcul = p.getHp() - Number(c.getValue("damage")) <= 0;

    // Boşluk, /kill ve oldur() içindeki kill() bu türle gelir: engelleme, yalnız kaydı temizle
    if (String(c.getValue("damageType")) === "outOfWorld")
    {
        if (olumcul && baygin(p)) temizle(p);

        return;
    }

    if (baygin(p)) { c.cancel(); return; }                         // baygınken yeni hasar alma
    if (!olumcul) return;

    c.cancel();
    bayilt(c, p);
}

function bayilt(c, p)
{
    p.getStates().setNumber("rp_baygin", SURE_SN);
    mappet.set("bayilma.yardim." + p.getUniqueId(), null);         // önceki baygınlıktan yardım kalmasın
    p.setHp(1);
    yatir(p);
    p.sendTitleDurations(5, 60, 10);
    p.sendSubtitle("§7Yardım bekle ya da §f!pes §7yaz");
    p.sendTitle("§4Bayıldın");

    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var q = hepsi.get(i);

        if (!q.isSame(p) && yakin(q, p, 30)) q.send("§c" + p.getName() + " yere yığıldı. §7Yanında §f!kaldir §7yaz.");
    }
}

function yatir(p)
{
    p.dismount();

    var s = p.getPosition();

    p.lockPosition(s.x, s.y, s.z);
    p.applyPotion(mappet.getPotion("blindness"), 60, 0, false);
}

function temizle(p)
{
    p.getStates().reset("rp_baygin");
    p.unlockPosition();
    p.removePotion(mappet.getPotion("blindness"));
}

function kaldir(p)
{
    temizle(p);
    p.setHp(KALKINCA_CAN);
    p.sendTitle("§aAyağa kalktın");
}
```
