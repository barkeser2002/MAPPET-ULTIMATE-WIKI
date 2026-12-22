# itaatamasyali.js — dongu() (satır 536)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c)
{
    A = ayarOku(c);

    var liste = kayitOku(c);
    var st = srv(c);
    var hizli = false;
    var now = simdi();
    var anahtarlar = Object.keys(liste);
    var i;

    if (anahtarlar.length === 0)
    {
        st.setNumber("itaat.hb", 0);

        return 0;
    }

    st.setNumber("itaat.hb", now);

    for (i = 0; i < anahtarlar.length; i++)
    {
        var k = anahtarlar[i];
        var e = liste[k];
        var hedef = null;

        try { hedef = c.getServer().getPlayer(String(e.n)); } catch (err) { hedef = null; }

        // cevrimdisi: kaydi birak (giriste itaatGiris temizler)
        if (hedef === null || hedef === undefined) { delete liste[k]; continue; }

        if (hedefAdimi(c, hedef, e, now)) { if (e.faz !== "tut") hizli = true; }
        else delete liste[k];
    }

    kayitYaz(c, liste);

    return sayiAnahtar(liste) > 0 ? (hizli ? 1 : TUTMA_ARALIK) : 0;
}
```
