# athenastore.js — magazaHandler_ic() (satır 826)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](magazaHandler_ic.md)

```javascript
            idx = (idx + (last === "sonraki" ? 1 : -1) + liste.length) % liste.length;
            st.setString(ST_SEC, liste[idx].id);
            st.setNumber(ST_SAYFA, Math.floor(idx / (liste.length > 8 ? 7 : 8)));
            st.setNumber(ST_MOD, 0);
        }
    }
    else if (last === "pgPrev" || last === "pgNext")
    {
        st.setNumber(ST_SAYFA, Math.max(0, Number(st.getNumber(ST_SAYFA)) + (last === "pgNext" ? 1 : -1)));
    }
    else if (last === "fav")
    {
        var s1 = urunBul(metinOku(st, ST_SEC));

        if (s1 !== null)
        {
            var eklendi = favDegistir(p, s1.id);

            msg = eklendi ? S + "e★ " + S + "7Favorilere eklendi" : S + "7Favoriden çıkarıldı";

            try { p.playSound("minecraft:entity.experience_orb.pickup", Number(p.getPosition().x), Number(p.getPosition().y), Number(p.getPosition().z), 0.5, eklendi ? 1.6 : 0.8); } catch (e1) {}
        }
    }
    else if (last === "m3d")
    {
        st.setNumber(ST_MOD, Number(st.getNumber(ST_MOD)) === 1 ? 0 : 1);
    }
    else if (last === "talep")
    {
        var s2 = urunBul(metinOku(st, ST_SEC));

        if (s2 !== null) msg = talepGonder(c, p, s2);
    }
    else if (last === "kapat" || last === "kapat_x")
    {
        p.closeUI();

        return;
    }
    else
    {
        yeniden = false;
    }

    if (yeniden)
    {
        if (msg !== null) st.setString(ST_MSG, msg);

        magazaAc(c);
    }
}
```
