# TelsizByPolat.js — grupSohbetAc() (satır 501)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function grupSohbetAc(c, p, gid)
{
    var benim = p.getName();
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, grupAdi(c, benim, gid) + "  (" + grupUyeleri(c, gid).length + " üye)", -112);
    grupGecisButonlari(c, ui, benim, gid);

    sohbetKutusu(ui, sohbetYazisi(c, satirlariOku(c, grupMesajAnahtar(gid)), benim));

    metinKutusu(ui, "mesaj", -150, 90, 220, MAKS_MESAJ_UZUNLUK);
    dugme(ui, "Gönder", "gonder", 75, 90, 75);
    dugme(ui, "Geri", "geri_ana", -150, 115, 80);

    // Sadece grubu kuran kişide: Yönet butonu
    if (grupSahibi(c, gid) === benim)
    {
        dugme(ui, "Yönet", "yonet", 70, 115, 80);
    }

    durumKaydet(p, "grup", gid);
    p.openUI(ui);
}
```
