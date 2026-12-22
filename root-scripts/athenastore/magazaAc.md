# athenastore.js — magazaAc() (satır 594)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](magazaAc-2.md)

```javascript
function magazaAc(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var kat = metinOku(st, ST_KAT);

    if (kat === "") kat = "tum";

    var liste = urunListesi(p, kat);
    var secId = metinOku(st, ST_SEC);
    var idx = -1;
    var i;

    for (i = 0; i < liste.length; i++)
    {
        if (liste[i].id === secId) idx = i;
    }

    if (idx < 0 && liste.length > 0) idx = 0;

    var sec = idx >= 0 ? liste[idx] : null;

    if (sec !== null) st.setString(ST_SEC, sec.id);

    var satir = liste.length > 8 ? 7 : 8;
    var sayfaSay = Math.max(1, Math.ceil(liste.length / satir));
    var sayfa = sinirla(Number(st.getNumber(ST_SAYFA)), 0, sayfaSay - 1);

    st.setNumber(ST_SAYFA, sayfa);

    var msg = metinOku(st, ST_MSG);

    st.setString(ST_MSG, "");

    var ui = mappet.createUI(c, "magazaHandler").background().paused(false);

    arkaPlan(ui);

    // --- Başlık: kapat ---
    dugme(ui, "kapat_x", "×", 408, 8, 22, 20, argb(0xFF, 0x3A1418));

    // --- Sekmeler ---
    var sekmeler = [["tum", "k_tum", 56], ["Aksesuar", "k_aks", 72], ["Büyük Model", "k_buyuk", 90], ["fav", "k_fav", 76]];
    var sx = 8;

    for (i = 0; i < sekmeler.length; i++)
    {
        var kod = sekmeler[i][0];
        var aktif = (kod === kat);
        var yaz = (kod === "fav" ? "★ " : "") + sekmeEtiketi(kod) + " (" + katSay(p, kod) + ")";
        var kb = dugme(ui, sekmeler[i][1], aktif ? S + "e" + yaz : S + "7" + yaz, sx, 44, sekmeler[i][2], 16, aktif ? argb(0xFF, 0x7A5C14) : argb(0xFF, 0x16203D));

        kb.tooltip(sekmeEtiketi(kod), 0);
        sx += sekmeler[i][2] + 4;
    }
```
