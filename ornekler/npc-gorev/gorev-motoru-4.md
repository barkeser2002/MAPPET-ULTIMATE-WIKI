# Örnek: Görev motoru

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](gorev-motoru-3.md) · [sonraki](gorev-motoru-5.md)

## Kod (devamı)

```javascript
function olum(c)
{
    var olen = c.getSubject(), vuran = c.getObject();

    if (!olen || !vuran || !vuran.isPlayer()) return;

    var kimlik = String(olen.isNPC() ? olen.getNpcId() : olen.getEntityId());

    artir(vuran, function (h) { return h.tur === "oldur" && h.varlik === kimlik; });
}

function tik(c)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++) konumBak(liste.get(i));
}

function konumBak(p)
{
    var y = p.getPosition();

    artir(p, function (h)
    {
        if (h.tur !== "git" || p.getDimension() !== (h.boyut || 0)) return false;

        var dx = y.x - h.x, dy = y.y - h.y, dz = y.z - h.z;

        return dx * dx + dy * dy + dz * dz <= h.r * h.r;
    });
}

function npc(c)
{
    var n = c.getSubject();
    var p = c.getPlayer();

    if (!n || !n.isNPC() || !p) return;

    var kimlik = String(n.getNpcId());
    var a = aktif(p), id;

    // 1) Teslim
    for (id in a)
    {
        if (GOREVLER[id] && GOREVLER[id].alan === kimlik && tamam(p, id, a)) { teslim(p, id, a); return; }
    }

    // 2) Bu NPC ile konuşma hedefi
    var h = artir(p, function (x) { return x.tur === "konus" && x.npc === kimlik; });

    if (h) { p.send("§6» §f" + h.soz); return; }

    // 3) Yeni görev teklifi
    for (id in GOREVLER)
    {
        if (GOREVLER[id].veren === kimlik && alinabilir(p, id)) { teklifEt(c, p, id); return; }
    }

    p.send("§7Şu an konuşacak bir şey yok.");
}
```
