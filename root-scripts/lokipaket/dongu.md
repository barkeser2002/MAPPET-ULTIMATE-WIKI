# lokipaket.js — dongu() (satır 1182)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c, ad, kimlik, d)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;                                   // oyuncu cikti

    var st = p.getStates();

    if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_LOOP) !== kimlik) return;

    if (!sahipMi(p)) return;

    st.setNumber(K_NABIZ, Date.now());

    try { kare(c, p, d); }
    catch (err) { hataLog("dongu hatasi: " + err); }

    c.scheduleScript(ADIM_TICK, function (ctx) { dongu(ctx, ad, kimlik, d); });
}
```
