# Örnek: Posta kutusu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](posta-kutusu-2.md) · [sonraki](posta-kutusu-4.md)

## Kod (devam)

```javascript
function gonder(c, p, ad, para, yazi)
{
    var uuid = ad ? String(c.getServer().getStates().getString("rp_uuid." + ad.toLowerCase())) : "", st = p.getStates();

    if (!ad || !yazi || para < 0) { p.send("§7Kullanım: §f!posta yaz <oyuncu> <mesaj> §7ya da §f!posta para <oyuncu> <tutar> <mesaj>"); return; }
    if (!uuid) { p.send("§cBu oyuncu sunucuya hiç girmemiş."); return; }
    if (Date.now() - st.getNumber("rp_posta_an") < ARA_MS) { p.send("§cBiraz bekle."); return; }
    if (st.getNumber(PARA) < para) { p.send("§cYetersiz para."); return; }

    var l = kutu(c, uuid), son = l[l.length - 1];

    if (l.length >= KUTU_BOYU) { p.send("§cKarşı tarafın posta kutusu dolu."); return; }

    st.setNumber("rp_posta_an", Date.now());
    st.setNumber(PARA, st.getNumber(PARA) - para);
    l.push({ an: Math.max(Date.now(), son ? son.an + 1 : 0), kim: String(p.getName()), yazi: yazi.slice(0, 200), para: para, okundu: false });
    kutuYaz(c, uuid, l);
    p.send("§aMektup gönderildi: §f" + ad);

    var h = c.getServer().getEntity(uuid);

    if (h) h.send("§6Yeni mektup: §f" + p.getName() + " §7(!posta)");
}
```
