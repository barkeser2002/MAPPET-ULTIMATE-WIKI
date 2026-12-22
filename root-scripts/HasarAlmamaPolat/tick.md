# HasarAlmamaPolat.js — tick() (satır 107)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  HER TICK KONTROL
// ---------------------------------------------------
function tick(c, ad, kimlik)
{
    var p = c.getServer().getPlayer(ad);

    if (!p)
    {
        return; // oyuncu çıktı, döngü biter
    }

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_LOOP) !== kimlik)
    {
        return; // kapatıldı ya da yeni bir döngü başladı
    }

    st.setNumber(K_NABIZ, Date.now());

    try
    {
        kontrol(c, p, st);
    }
    catch (err)
    {
        hataYaz("tick", err);
    }

    c.scheduleScript(1, function (c2)
    {
        tick(c2, ad, kimlik);
    });
}
```
