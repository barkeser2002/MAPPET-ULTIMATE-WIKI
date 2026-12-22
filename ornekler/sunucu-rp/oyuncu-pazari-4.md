# Örnek: Oyuncu pazarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](oyuncu-pazari-3.md) · [sonraki](oyuncu-pazari-5.md)

## Kod (devam)

```javascript
function islem(c, p, no, tur)
{
    var liste = ilanlar(c), sira = -1;

    for (var i = 0; i < liste.length; i++) if (liste[i].no === no) sira = i;

    if (sira < 0) return "§cBu ilan artık yok.";

    var ilan = liste[sira], benim = ilan.satici === String(p.getUniqueId()), st = p.getStates();

    if (tur === "geri" && !benim) return "§cBu ilan senin değil.";
    if (tur === "al" && benim) return "§cKendi ilanını alamazsın.";
    if (tur === "al" && st.getNumber(PARA) < ilan.fiyat) return "§cParan yetmiyor.";

    var esya = mappet.createItemNBT(ilan.nbt);

    if (!esya || esya.isEmpty()) return "§cEşya oluşturulamadı, yöneticiye haber ver.";

    // İlan önce silinir: aynı eşya iki kişiye verilmez
    liste.splice(sira, 1);
    kaydet(c, liste);

    if (tur === "al")
    {
        st.setNumber(PARA, st.getNumber(PARA) - ilan.fiyat);
        saticiyaOde(c, ilan);
    }

    p.giveItem(esya, true, true);

    return tur === "al" ? "§aSatın aldın: " + ilan.ad : "§aİlan geri alındı.";
}

// Satıcı çevrimdışıysa para sunucu state'inde bekler; cuzdan.js girişte aktarır
function saticiyaOde(c, ilan)
{
    var tutar = Math.floor(ilan.fiyat * (1 - KOMISYON));
    var satici = c.getServer().getEntity(ilan.satici);

    if (satici && satici.isPlayer())
    {
        satici.getStates().setNumber(PARA, satici.getStates().getNumber(PARA) + tutar);
        satici.send("§a" + ilan.ad + " satıldı: +" + tutar + " TL");
    }
    else c.getServer().getStates().add("rp_bekleyen." + ilan.satici, tutar);
}
```
