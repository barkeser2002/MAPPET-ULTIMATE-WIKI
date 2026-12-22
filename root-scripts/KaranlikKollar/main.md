# KaranlikKollar.js — main() (satır 754)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    if (!yetkiVar(p))
    {
        p.send("§c[Kollar] Bu güç sana ait değil.");

        return;
    }

    var st = p.getStates();
    var canli = st.getNumber(K_AKTIF) === 1 && (Date.now() - st.getNumber(K_NABIZ)) < 3000;

    if (canli)
    {
        // KAPAT: kollar kaybolur, 2. morph'a dön
        st.setNumber(K_AKTIF, 0);
        st.add(K_LOOP, 1);        // çalışan döngü kendini bitirir
        morphUygula(p, MORPH_KAPAT);
        p.send("§e[Kollar] Kara kollar kapandı.");

        return;
    }

    // AÇ
    st.setNumber(K_AKTIF, 1);
    st.add(K_LOOP, 1);
    st.setNumber(K_NABIZ, Date.now());
    morphUygula(p, MORPH_AC);
    p.send("§a[Kollar] Kara kollar açıldı. Her vuruş sırayla sağ ve sol kolla fırlatır (+" + SAVURMA_HASAR + " hasar). Kapatmak için scripti tekrar çalıştır.");

    var durum = { hp: {}, son: {}, uctayor: {}, engel: {}, vurus: [], savur: [], sag: true };

    dongu(c, String(p.getName()), st.getNumber(K_LOOP), 0, durum);
}
```
