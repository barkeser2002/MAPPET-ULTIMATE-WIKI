# Örnek: Hediye kodu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](hediye-kodu.md) · [sonraki](hediye-kodu-3.md)

## Kod (devam)

```javascript
function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, k)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(k));
}

function kullan(c, p, kod)
{
    var st = p.getStates(), hepsi = oku(c), isaret = "rp_kod." + kod;

    if (st.getNumber("rp_kod_an") + DENEME_ARASI > Date.now()) { p.send("§cBiraz bekle."); return; }

    st.setNumber("rp_kod_an", Date.now());

    var k = hepsi.hasOwnProperty(kod) ? hepsi[kod] : null;

    // Yanlış, bitmiş ve süresi geçmiş kod için aynı yanıt
    if (!k || k.sayi >= k.sinir || (k.bitis && Date.now() > k.bitis)) { p.send("§cBu kod geçersiz."); return; }

    // Kullanan listesi sunucuda büyümesin: işaret oyuncunun kendi state'inde durur
    if (st.getNumber(isaret) === k.no) { p.send("§cBu kodu zaten kullandın."); return; }

    st.setNumber(isaret, k.no);
    k.sayi++;
    yaz(c, hepsi);
    st.setNumber(PARA, st.getNumber(PARA) + k.para);
    p.send("§aKod kabul edildi: §f+" + k.para + " TL");
    p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1.3);
}
```
