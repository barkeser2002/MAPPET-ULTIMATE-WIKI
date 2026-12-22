# sonsuzlukeldiveni.js — tozGiris() (satır 1131)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function tozGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = lc(p.getName());
        var kayit = tozKayitlari(c);
        var st = ST(c);

        if (!kayit[ad]) return;

        if (num(st, "ts.gb." + ad, 0) === 1)
        {
            st.reset("ts.gb." + ad);
            geriDon(c, p, kayit[ad]);
            delete kayit[ad];
            dset(c, "ts.dust", kayit);

            return;
        }

        try { p.setGameMode(3); } catch (e2) { }

        try { p.send(SS + "7Toza kar\u0131\u015fm\u0131\u015f durumdas\u0131n. Geri getirilene kadar bekle."); } catch (e3) { }
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
