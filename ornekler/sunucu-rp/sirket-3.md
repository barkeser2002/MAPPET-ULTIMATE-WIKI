# Örnek: Oyuncu şirketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](sirket-2.md) · [sonraki](sirket-4.md)

## Kod (devam)

```javascript
function kur(c, p, ad)
{
    var st = p.getStates();

    if (sirketi(c, p)) { p.send("§cZaten bir şirkettesin."); return; }
    if (!/^[A-Za-z0-9çğıöşüÇĞİÖŞÜ_]{3,16}$/.test(String(ad || ""))) { p.send("§cAd 3-16 harf ve rakam olmalı, boşluksuz."); return; }

    var id = ad.toLowerCase();

    if (oku(c, id)) { p.send("§cBu adda bir şirket var."); return; }
    if (st.getNumber(PARA) < KURMA_BEDELI) { p.send("§cKurmak için " + KURMA_BEDELI + " TL gerekiyor."); return; }

    var s = { id: id, ad: ad, sahip: String(p.getUniqueId()), kasa: 0, uyeler: {} };

    s.uyeler[s.sahip] = String(p.getName());
    st.setNumber(PARA, st.getNumber(PARA) - KURMA_BEDELI);
    st.setString("rp_sirket", id);
    yaz(c, s);
    p.send("§a" + ad + " kuruldu.");
}

function davet(c, p, ad)
{
    var s = sirketi(c, p), hedef = ad ? c.getServer().getPlayer(ad) : null;

    if (!s || !sahipMi(s, p)) { p.send("§cYalnız şirket sahibi davet edebilir."); return; }
    if (!hedef) { p.send("§cOyuncu çevrimdışı."); return; }

    mappet.set("sirket_davet." + hedef.getUniqueId(), s.id);
    p.send("§7Davet gönderildi.");
    hedef.send("§6" + s.ad + " §7seni işe çağırıyor. Kabul için: §f!sirket katil");
}
```
