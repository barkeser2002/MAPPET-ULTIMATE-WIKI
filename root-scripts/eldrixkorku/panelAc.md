# eldrixkorku.js — panelAc() (satır 3273)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](panelAc-2.md)

```javascript
// ---------------------------------------------------
//  PANEL
// ---------------------------------------------------
function panelAc(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var cfg = cfgOku(p);
    var tab = cfg.sekme;
    var sp = SPEC[tab];
    var d = cfg.d[tab];
    var al = alanBul(sp);
    var i;

    // Bekleyen durum mesajı (bir kez gösterilir)
    var msg = String(st.getString(K_MESAJ));

    if (msg === "null" || msg === "undefined") msg = "";

    st.setString(K_MESAJ, "");

    var ui = mappet.createUI(c, "panelHandler").background().paused(false);

    arkaPlan(ui);

    // Sekmeler
    var sx = 8;

    for (i = 0; i < SEKMELER.length; i++)
    {
        var aktif = (SEKMELER[i][0] === tab);
        var sb = dugme(ui, "sek_" + SEKMELER[i][0], SEKMELER[i][1], sx, 30, SEKMELER[i][2], 20, aktif ? 0xFF7A2CCB : 0xFF231338);

        sb.tooltip(SEKMELER[i][1], 0);
        sx += SEKMELER[i][2] + 3;
    }

    // Sol sütun: hedef seçimi
    etiket(ui, null, "HEDEF", 12, 55, 100, 10, 0xB9A7E8);

    var hl = hedefListesi(c);
    var hs = hl.indexOf(hedefSecimMetni(cfg.hedef));

    if (hs < 0) hs = 0;

    var hedefListe = ui.stringList(hl, hs).id("hedef_liste");

    hedefListe.background(0x88000000);
    yer(hedefListe, 8, 66, 112, 110);

    dugme(ui, "hedef_yenile", "Listeyi Yenile", 8, 180, 112, 16, 0xFF2B1A47);
    dugme(ui, "hedef_kendim", "Kendime (Test)", 8, 199, 112, 16, 0xFF2B1A47);

    // Sağ alan: sekmeye özel içerik
    if (sp.liste && tab !== "skin")
    {
        var lh = 152;

        if (tab === "gosteri") lh = 92;
        else if (sp.yazilar && sp.yazilar.length > 0) lh = sp.yazilar[0].y - 4 - BY;
```
