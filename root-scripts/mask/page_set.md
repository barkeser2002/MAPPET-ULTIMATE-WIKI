# mask.js — page_set() (satır 1092)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_set(X, col)
{
    var cf = cfgGet(X.st);
    var i;

    head(col, "Ayarlar (Y\u00f6netici)");

    line(col, "G\u00f6z\u00fcnden kaybolunan ki\u015filer (Grand Master)", 0x90a4ae);

    for (i = 0; i < cf.gms.length; i++)
    {
        entry(col, {t1: cf.gms[i], c1: 0xffc857, t2: onlinePlayerName(X.c, cf.gms[i]) ? "\u00e7evrimi\u00e7i" : "\u00e7evrimd\u0131\u015f\u0131", h: 22,
                    btn: [["Kald\u0131r", "cf.rem." + i, BTN.bad, 52]]});
    }

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("gmname");
    r.textbox(inp(X, "gmname")).id("in.gmname").h(16).tooltip("Oyuncu ad\u0131").maxLength(24);
    btn(r, "Ekle", "cf.add", BTN.ok, 50, 16);

    line(col, "Gizlenme bi\u00e7imi", 0x90a4ae);
    chips(col, X, "hm", [["blind", "G\u00f6z karar\u0131r"], ["invis", "Maskeli g\u00f6r\u00fcnmez"], ["both", "\u0130kisi birden"], ["off", "Kapal\u0131"]], flt(X, "hm", cf.hideMode));
    line(col, "\u00c7arp\u0131lma sertli\u011fi", 0x90a4ae);
    chips(col, X, "lv", [["2", "Hafif"], ["4", "Orta"], ["6", "Tam hareketsiz"]], flt(X, "lv", String(cf.level)));

    slider(col, X, "n_srange", "Menzil (blok)", 10, 120, cf.range);
    slider(col, X, "n_scone", "G\u00f6r\u00fc\u015f a\u00e7\u0131s\u0131 (derece)", 40, 180, cf.cone);
    slider(col, X, "n_sstun", "\u00c7arpma s\u00fcresi (sn)", 5, 60, cf.stun);
    slider(col, X, "n_scd", "Bekleme (sn)", 10, 600, cf.cd);

    var b = col.row(3);

    b.getCurrent().h(18);
    btn(b, "Ayarlar\u0131 Kaydet", "cf.save", BTN.ok);
    btn(b, "G\u00f6zc\u00fcy\u00fc Yeniden Ba\u015flat", "cf.restart", BTN.neu);
}
```
