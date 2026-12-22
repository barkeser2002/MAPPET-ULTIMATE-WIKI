# Rehber: Morph geçmişi ve geri alma

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](morph-gecmisi-2.md)

İki script birlikte çalışır: biri her oyuncunun morph değişikliklerini kaydeder, diğeri kaydı geriye sarar. Ortak noktaları state anahtarlarıdır (`mh_n` kayıt sayısı, `mh_0`, `mh_1`, ... kayıtlar) ve "morph yok" işareti; ikisinde de aynı olmak zorundadır.

Kayıt tarafı (`player_login` tetikleyicisine bağlanır, 4 tick'te bir bakar):

```javascript
var MAKS_GECMIS = 20, MORPH_YOK = "__yok__";

function gecmisEkle(st, metin)
{
    var n = st.getNumber("mh_n");

    if (n >= MAKS_GECMIS)            // doluysa en eskiyi at, kalanları kaydır
    {
        for (var i = 0; i < n - 1; i++)
        {
            st.setString("mh_" + i, st.getString("mh_" + (i + 1)));
        }

        st.reset("mh_" + (n - 1));
        n = n - 1;
    }

    st.setString("mh_" + n, metin);
    st.setNumber("mh_n", n + 1);
    st.setString("mh_son", metin);
}

function izle(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("mh_geri") !== 1)
    {
        var m = p.getMorph();
        var metin = m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;

        if (st.getString("mh_son") !== metin) gecmisEkle(st, metin);
    }

    c.scheduleScript("izle", 3);     // içeriden 3 = 4 tick'te bir
}
```

Geri alma tarafı (`ResettingSword1.js`): geçmiş `[1, 2, 3, 4]` ise 4 şu anki morph'tur. Son kayıt silinir, bir önceki uygulanır.
