# codemanmorph.js — kayitOku() (satır 407)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kayitli skin/beden: once oyuncu state'i, yoksa sunucudaki yedek (isimle).
// Yedekten bulunursa oyuncu state'ine geri yazilir (yaz=true ise).
function kayitOku(c, p, yaz) {
    var st = p.getStates(), skin = gs(st, "cm_skin"), cin = gs(st, "cm_cinsiyet");
    if (!skinURLGecerli(skin)) {
        try {
            var ss = c.getServer().getStates(), k = ad(p).toLowerCase();
            var s2 = gs(ss, "cm_skin_" + k), c2 = gs(ss, "cm_cinsiyet_" + k);
            if (skinURLGecerli(s2)) {
                skin = s2; cin = c2;
                if (yaz) {
                    st.setString("cm_skin", s2);
                    if (cinsiyetGecerli(c2)) st.setString("cm_cinsiyet", c2);
                    st.setNumber("cm_done", 1);
                }
            }
        } catch (e) {}
    }
    return { skin: skin, cinsiyet: cinsiyetGecerli(cin) ? cin : "erkek" };
}
```
