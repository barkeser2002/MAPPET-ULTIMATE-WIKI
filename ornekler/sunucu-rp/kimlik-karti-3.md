# Örnek: Kimlik kartı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](kimlik-karti-2.md) · [sonraki](kimlik-karti-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || String(ctx.getLast()) !== "kaydet") return;

    var d = ctx.getData(), st = p.getStates(), kayitli = st.has("rp_kimlik_no");
    var ad = adDuzelt(d.getString("ad")), soyad = adDuzelt(d.getString("soyad")), yas = Math.floor(d.getDouble("yas"));

    if (!ad || !soyad) { ctx.get("not").label("§cAd ve soyad 2-16 harf olmalı."); return; }
    if (!(yas >= 18 && yas <= 90)) { ctx.get("not").label("§cYaş 18 ile 90 arasında olmalı."); return; }

    if (kayitli)
    {
        if (st.getNumber("rp_para") < DEGISTIRME_BEDELI) { ctx.get("not").label("§cParan yetmiyor."); return; }

        st.setNumber("rp_para", st.getNumber("rp_para") - DEGISTIRME_BEDELI);
    }
    else st.setNumber("rp_kimlik_no", 10000 + c.getServer().getStates().add("rp_kimlik_sayac", 1));

    st.setString("rp_ad", ad);
    st.setString("rp_soyad", soyad);
    st.setNumber("rp_yas", yas);
    p.closeUI();
    p.send("§aKimliğin hazır. Göstermek için: §f!kimlik goster");
}
```
