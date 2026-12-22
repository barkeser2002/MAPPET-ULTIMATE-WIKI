# HasarAlmamaPolat.js — main() (satır 66)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    var st = p.getStates();
    var canli = st.getNumber(K_AKTIF) === 1 && (Date.now() - st.getNumber(K_NABIZ)) < 3000;

    if (canli)
    {
        st.setNumber(K_AKTIF, 0);
        st.add(K_LOOP, 1);
        p.send("§eArkaya geçme kapatıldı.");

        return;
    }

    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());

    var kimlik = st.getNumber(K_LOOP);
    var ad = String(p.getName());

    c.scheduleScript(1, function (ctx)
    {
        tick(ctx, ad, kimlik);
    });

    p.send("§aArkaya geçme açık: biri sana nişan alıp vurabilecek hâle gelince arkasına ışınlanacaksın."
        + (MERMI_KAC ? " Sana gelen ok ve atılan şeylerden de otomatik yana kaçacaksın." : "")
        + " Kapatmak için scripti tekrar çalıştır.");
}
```
