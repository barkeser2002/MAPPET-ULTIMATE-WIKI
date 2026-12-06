# Rehber: Yetenek ağacı

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](yetenek-agaci-3.md) · [sonraki](yetenek-agaci-5.md)

Kazma hızı, direnç, yenilenme ve gece görüşü için nitelik yoktur; bunlar iksirle verilir. Script 30 saniyelik iksir uygular ve 10 saniyede bir yeniler; düğümün kademesi iksir seviyesidir, bkz. [iksir etkileri](../efektler/iksir-etkileri.md).

Bakım döngüsü: ölüm değiştiricileri siler, iksirler biter. Script tek bir genel döngüyle 2 saniyede bir çevrimiçi herkesi gezer ve eksik olanı yerine koyar. Döngünün kimliği bellekte durur; böylece ikinci bir döngü başlamaz, bkz. [nabız kontrolü](../zamanlama/nabiz-kontrolu.md).

```javascript
function donguBaslat(c)
{
    var t = Number(mappet.get("ag_dongu_t")) || 0;

    if (Date.now() - t < 7000) return;                // döngü zaten yaşıyor

    var id = Date.now() + "_" + Math.floor(Math.random() * 1000000);

    mappet.set("ag_dongu_id", id);
    mappet.set("ag_dongu_t", Date.now());
    c.scheduleScript(40, function (c2) { donguAdim(c2, id); });
}

function donguAdim(c, id)
{
    if (String(mappet.get("ag_dongu_id")) !== id) return;       // yerine yenisi başlamış

    mappet.set("ag_dongu_t", Date.now());

    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        try { bakimOyuncu(liste.get(i)); } catch (e) {}
    }

    c.scheduleScript(40, function (c2) { donguAdim(c2, id); });
}

function giris(c)
{
    donguBaslat(c);

    var p = c.getSubject();

    if (p && p.isPlayer()) bakimOyuncu(p);
}
```

`giris` üç tetikleyiciye bağlanır: `player_login`, `player_respawn` ve `server_load`. Sunucu açılışında özne oyuncu değildir; o çağrı yalnızca döngüyü başlatır.

Yönetici işlevleri komutla veri alır:
