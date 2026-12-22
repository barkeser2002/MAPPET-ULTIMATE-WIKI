# KaranlikKollar.js — dongu() (satır 799)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ANA DÖNGÜ (her tick)
// ---------------------------------------------------
function dongu(c, ad, kimlik, tick, durum)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return; // oyuncu çıktı, döngü biter
    }

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_LOOP) !== kimlik)
    {
        return; // kapatıldı ya da yeni döngü başladı
    }

    if (p.getHp() <= 0)
    {
        st.setNumber(K_AKTIF, 0);
        st.add(K_LOOP, 1);

        return;
    }

    st.setNumber(K_NABIZ, Date.now());

    try
    {
        kare(c, p, tick, durum);
    }
    catch (err)
    {
        mappet.getLogger().error("kara_kollar dongu hatasi: " + err);
    }

    c.scheduleScript(1, function (ctx)
    {
        dongu(ctx, ad, kimlik, tick + 1, durum);
    });
}
```
