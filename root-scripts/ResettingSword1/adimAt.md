# ResettingSword1.js — adimAt() (satır 79)

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  TEK ADIM: bir oyuncuyu bir kayıt geriye alır. Sarma sürsün mü (true/false) döndürür.
// ---------------------------------------------------
function adimAt(c, p, tetikAd)
{
    var st = p.getStates();
    var n = sayi(st, "mh_n");

    // Geri gidecek yer yok (ya da kayıt silinmiş): bitir
    if (n < 2)
    {
        st.setNumber("mh_geri", 0);

        return false;
    }

    var onceki = String(st.getString("mh_" + (n - 2)));

    morphUygula(p, onceki);

    // Son kaydı geçmişten çıkar
    st.reset("mh_" + (n - 1));
    st.setNumber("mh_n", n - 1);

    // Gerçek (normalize edilmiş) morph metnini "son" yap: Script 1 bunu yeni değişim sanmasın
    try { st.setString("mh_son", morphMetni(p)); } catch (e) { st.setString("mh_son", onceki); }

    if (BILDIR)
    {
        try
        {
            var t = c.getServer().getPlayer(tetikAd);

        }
        catch (e2) {}
    }

    if (OYUNCUYA_BILDIR)
    {
    }

    if (n - 1 < 2)
    {
        // En başa ulaşıldı
        st.setNumber("mh_geri", 0);

        return false;
    }

    return true;
}
```
