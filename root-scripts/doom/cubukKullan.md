# doom.js — cubukKullan() (satır 2522)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Esyalarin tetikleyicileri ---
// Sag tik (havaya, bloga ya da varliga)
function cubukKullan(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var r = hazirla(c, p, true);

    if (!r || !r.cubukAcik) return;

    // Ayni tikte blok + hava olaylari ikisi birden gelirse tek sayilir
    if (r.cubukSon === r.t) return;

    r.cubukSon = r.t;

    var id = "";

    try { id = String(c.getValue("yet") || ""); } catch (err) { id = ""; }

    if (!id) id = CUBUK[r.cubukSec];

    // Elde tutulan hep ortadaki esyadir; baska yuvadan geldiyse once onu sec
    if (id !== CUBUK[r.cubukSec])
    {
        var i = CUBUK.indexOf(id);

        if (i >= 0) { r.cubukSec = i; cubukKur(p, r, false); }
    }

    try
    {
        var shift = shiftBasili(p);

        if (id === "ucus")
        {
            if (shift) { if (r.ucus) hizTus(p, r); else ucusTus(p, r); }
            else ucusTus(p, r);
        }
        else if (shift && id === "bot") { botGeriCagir(p, r); animOynat(p, r, "botGeri"); }
        else if (shift && id === "tk" && r.tk) { tkBirak(p, r, p.getWorld(), true); bekle(r, yetBul("tk")); }
        else if (shift) panelAc(c, p);
        else kullan(c, p, yetBul(id), true);
    }
    catch (e2) { hataYaz("cubukKullan", e2); }

    cubukKur(p, r, false);
    secimHudGuncelle(p, r, true);
}
```
