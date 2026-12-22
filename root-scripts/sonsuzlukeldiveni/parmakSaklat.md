# sonsuzlukeldiveni.js — parmakSaklat() (satır 445)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// GUI'siz tek tu\u015f: ilk \u00e7a\u011fr\u0131 onay ister, 6 sn i\u00e7inde ikinci \u00e7a\u011fr\u0131 \u015faklat\u0131r
function parmakSaklat(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();

        if (!yetkili(p)) { mesaj(p, "Eldiveni kullanma yetkin yok."); return; }

        if (simdi() - num(st, "ts_conf", 0) < 6000)
        {
            st.setNumber("ts_conf", 0);
            snapBaslat(c, p);
        }
        else
        {
            st.setNumber("ts_conf", simdi());
            mesaj(p, SS + "c\u2620 EVREN\u0130N YARISI YOK OLACAK. " + SS + "fOnaylamak i\u00e7in 6 sn i\u00e7inde tekrar kullan.");
        }
    }
    catch (err) { hataGoster(c, "parmakSaklat", err); }
}
```
