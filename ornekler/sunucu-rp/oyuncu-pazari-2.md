# Örnek: Oyuncu pazarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](oyuncu-pazari.md) · [sonraki](oyuncu-pazari-3.md)

## Kod (devam)

```javascript
function ilanlar(c)
{
    var st = c.getServer().getStates(), ham = String(st.getString(KAYIT));

    try { return JSON.parse(ham || "[]"); }
    catch (e)
    {
        // Eşyalar bu kayıtta duruyor: üstüne yazmadan önce bir kopyasını sakla
        st.setString(KAYIT + "_bozuk", ham);
        st.reset(KAYIT);
        mappet.getLogger().error("oyuncu-pazari: kayıt bozuk, kopyası " + KAYIT + "_bozuk içinde");

        return [];
    }
}

function kaydet(c, liste)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(liste));
}

function ilanVer(c, p, s)
{
    var fiyat = /^\d{1,9}$/.test(s) ? parseInt(s, 10) : 0;
    var esya = p.getMainItem(), liste = ilanlar(c), kimlik = String(p.getUniqueId());
    var benim = liste.filter(function (i) { return i.satici === kimlik; }).length;

    if (fiyat < 1) { p.send("§7Satacağın eşyayı eline al ve yaz: §f!ilan <fiyat>"); return; }
    if (esya.isEmpty()) { p.send("§cElin boş."); return; }
    if (benim >= EN_COK_ILAN) { p.send("§cEn çok " + EN_COK_ILAN + " ilan verebilirsin."); return; }
    if (liste.length >= EN_COK_TOPLAM) { p.send("§cPazar dolu, sonra dene."); return; }

    liste.push({
        no: Math.floor(c.getServer().getStates().add("rp_ilan_sayac", 1)),
        satici: kimlik, saticiAd: String(p.getName()), fiyat: fiyat,
        ad: String(esya.getDisplayName()).replace(/§./g, ""), adet: esya.getCount(),
        nbt: String(esya.serialize().stringify())
    });

    p.setMainItem(mappet.createItem("minecraft:air"));
    kaydet(c, liste);
    p.send("§aİlan verildi: " + fiyat + " TL. Vazgeçersen !pazar menüsünden geri al.");
}
```
