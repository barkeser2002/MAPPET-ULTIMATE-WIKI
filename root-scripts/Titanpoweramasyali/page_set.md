# Titanpoweramasyali.js — page_set() (satır 710)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_set(X, col)
{
    var cf = X.cf;
    var i;

    head(col, "Ayarlar");

    if (X.v["in"].komut === undefined) X.v["in"].komut = cf.komut;

    line(col, "Yumrukta \u00e7al\u0131\u015facak komut (ba\u015f\u0131nda / olmadan)", 0x90a4ae);
    input(col, X, "komut", "\u00d6rn: mp event trigger @p ChosenOneAtesParcala", 150);
    line(col, "{oyuncu} = yumruk atan, {hedef} = vurulan yaz\u0131labilir.", 0x78909c, 11);

    chips(col, X, "runas", [["1", "Komut oyuncunun konumundan \u00e7al\u0131\u015fs\u0131n"], ["0", "Komut oldu\u011fu gibi \u00e7al\u0131\u015fs\u0131n"]], flt(X, "runas", cf.runAs ? "1" : "0"));
    line(col, "Sald\u0131ran kim? (olayda hangi taraf)", 0x90a4ae);
    chips(col, X, "rol", [["subject", "Subject"], ["object", "Object"], ["auto", "Otomatik"]], flt(X, "rol", cf.rol));
    slider(col, X, "n_bekleme", "Bekleme (ms)", 0, 2000, cf.bekleme);

    var b = col.row(3);

    b.getCurrent().h(18);
    btn(b, "Ayarlar\u0131 Kaydet", "cf.save", BTN.ok);
    btn(b, "Komutu Varsay\u0131lana D\u00f6nd\u00fcr", "cf.reset", BTN.neu);

    head(col, "Yetkililer");

    for (i = 0; i < cf.auth.length; i++)
    {
        entry(col, {t1: cf.auth[i], c1: 0xffb347, t2: X.c.getServer().getPlayer(String(cf.auth[i])) ? "\u00e7evrimi\u00e7i" : "\u00e7evrimd\u0131\u015f\u0131", h: 22,
                    btn: [["Kald\u0131r", "cf.del." + i, BTN.bad, 52]]});
    }

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("aname");
    r.textbox(inp(X, "aname")).id("in.aname").h(16).tooltip("Yetki verilecek oyuncu ad\u0131").maxLength(24);
    btn(r, "Ekle", "cf.add", BTN.ok, 50, 16);
}
```
