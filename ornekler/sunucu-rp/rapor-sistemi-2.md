# Örnek: Rapor sistemi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](rapor-sistemi.md) · [sonraki](rapor-sistemi-3.md)

## Kod (devam)

```javascript
function yaz(c, l)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(l));
}

function raporla(c, p, ad, sebep)
{
    var st = p.getStates(), h = ad ? c.getServer().getPlayer(ad) : null;

    if (!h || sebep.length < 5) { p.send("§7Kullanım: §f!rapor <çevrimiçi oyuncu> <sebep>"); return; }
    if (h.isSame(p)) { p.send("§cKendini raporlayamazsın."); return; }
    if (Date.now() - st.getNumber("rp_rapor_an") < ARA_MS) { p.send("§cDakikada bir rapor gönderebilirsin."); return; }

    st.setNumber("rp_rapor_an", Date.now());

    var pos = h.getPosition(), l = oku(c), onceki = l[l.length - 1];

    // Aynı milisaniyede gelen iki rapor aynı numarayı almasın
    var no = onceki ? Math.max(Date.now(), onceki.no + 1) : Date.now();

    l.push({ no: no, eden: String(p.getName()), kim: String(h.getName()), sebep: sebep.slice(0, 120), x: pos.x, y: pos.y, z: pos.z, boyut: h.getDimension() });

    if (l.length > EN_COK) l.shift();

    yaz(c, l);
    p.send("§aRaporun yetkililere iletildi.");

    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (!yetkili(hepsi.get(i))) continue;

        hepsi.get(i).send("§c[Rapor] §f" + p.getName() + " §7-> §f" + h.getName() + "§7: " + sebep.slice(0, 120) + " §8(!raporlar)");
        hepsi.get(i).playStaticSound("minecraft:block.note.pling", 1, 0.8);
    }
}
```
