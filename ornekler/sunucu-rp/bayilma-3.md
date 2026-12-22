# Örnek: Bayılma ve ilk yardım

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](bayilma-2.md) · [sonraki](bayilma-4.md)

## Kod (devam)

```javascript
function oldur(p)
{
    temizle(p);                                                    // önce temizle: kill() da hasar olayı üretir
    p.kill();
}

// Saniyede bir: süreyi azalt, kaldırma sürüyorsa ilerlet
function say(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i);

        if (!baygin(p)) continue;
        if (p.getHp() <= 0) { temizle(p); continue; }              // başka bir yolla öldü

        var kalan = p.getStates().getNumber("rp_baygin") - 1;

        if (kalan <= 0) { oldur(p); continue; }

        p.getStates().setNumber("rp_baygin", kalan);
        yatir(p);
        p.sendActionBar("§c" + kalan + " saniye §7(vazgeçmek için §f!pes§7)");
        yardimIlerlet(c, p);
    }
}

function yardimIlerlet(c, p)
{
    var anahtar = "bayilma.yardim." + p.getUniqueId(), y = mappet.get(anahtar);

    if (!y) return;

    var q = c.getServer().getPlayer(y.ad);

    if (!q || !yakin(q, p, MENZIL) || baygin(q) || q.getHp() <= 0) { mappet.set(anahtar, null); return; }

    y.sn++;
    q.sendActionBar("§aKaldırılıyor: " + y.sn + "/" + KALDIRMA_SN);

    if (y.sn >= KALDIRMA_SN) { mappet.set(anahtar, null); kaldir(p); }
}

function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!kaldir" && m !== "!pes") return;

    c.cancel();

    if (m === "!pes" && baygin(p)) oldur(p);
    if (m === "!kaldir" && !baygin(p) && p.getHp() > 0) yardimBaslat(c, p);
}
```
