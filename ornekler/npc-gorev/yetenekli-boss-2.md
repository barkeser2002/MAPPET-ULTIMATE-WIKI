# Örnek: Yetenekli arena boss'u

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](yetenekli-boss.md) · [sonraki](yetenekli-boss-3.md)

## Kod (devamı)

```javascript
function tik(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC() || npc.getHp() <= 0) return;

    // Savaş bilgisi NPC'nin kendi verisinde: canıyla birlikte kaydedilir, sunucu kapanınca ikisi ayrı düşmez
    var veri = npc.getEntityData();
    var ekip = arenadakiler(c);

    // Arena bir süre boş kaldıysa (herkes öldü, kaçtı, sunucu kapandı) savaş baştan başlar
    if (veri.getDouble("basla") > 0 && Date.now() - veri.getDouble("gorulen") > BOS_SN * 1000) sifirla(c, npc, veri);
    if (ekip.length === 0) return;

    veri.setDouble("gorulen", Date.now());

    if (veri.getDouble("basla") === 0)
    {
        veri.setDouble("basla", Date.now());
        veri.setDouble("sonraki", Date.now() + ARA_SN * 1000);
        herkese(ekip, "§4§l" + AD + ": §r§cKüle dönmeye mi geldiniz?");
    }

    var ofke = Date.now() - veri.getDouble("basla") > OFKE_DK * 60000;
    var kalkan = kalkanDurumu(c, npc, veri, ekip);

    cubuk(npc, ekip, kalkan, ofke);

    if (uzaklik(npc.getPosition(), ARENA) > ARENA.r) npc.setPosition(ARENA.x, ARENA.y, ARENA.z);
    if (Date.now() < veri.getDouble("sonraki")) return;

    var sira = veri.getInt("sira");

    veri.setInt("sira", sira + 1);
    veri.setDouble("sonraki", Date.now() + (ofke ? ARA_SN / 2 : ARA_SN) * 1000);
    YETENEKLER[sira % YETENEKLER.length](c, npc, ekip, ofke ? 2 : 1);
}

/* Yetenekler: önce uyarı (telegraf), kısa süre sonra vuruş. Oyuncunun kaçacak zamanı olur. */
```
