# PolatCiftPortal.js — durdur() (satır 543)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  DÖNGÜYÜ BAŞLAT / DURDUR
// ---------------------------------------------------
function durdur(c, hedefAd, sebep)
{
    var q = c.getServer().getPlayer(hedefAd);

    if (!q) return;

    var st = q.getStates();

    st.setNumber(K_AKTIF, 0);
    st.add(K_LOOP, 1);

    c.executeCommand("effect " + hedefAd + " minecraft:levitation 0");

    var sahipAd = metin(st, K_SAHIPADI);
    var sahip = sahipAd !== "" ? c.getServer().getPlayer(sahipAd) : null;

    duyur(c, sahip, q, "§aStrength Gücü deaktif edildi! §f" + hedefAd + " §aartık Serbest");

    // Ölmediyse serbest bırakma parıltısı
    if (sebep !== "oyuncu öldü") serbestEfekti(q);
}
```
