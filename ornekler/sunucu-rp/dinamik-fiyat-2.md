# Örnek: Dinamik fiyatlı hal

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](dinamik-fiyat.md) · [sonraki](dinamik-fiyat-3.md)

## Kod (devam)

```javascript
// Bekleyen stok zamanla erir; döngü kurmadan, okunduğu anda hesaplanır
function stok(st, id)
{
    var miktar = st.getNumber("rp_hal." + id), an = st.getNumber("rp_hal_an." + id);

    return miktar <= 0 ? 0 : miktar * Math.pow(0.5, (Date.now() - an) / YARI_OMUR_MS);
}

function fiyat(st, id)
{
    var u = URUNLER[id];
    var oran = EN_DUSUK + (1 - EN_DUSUK) * Math.exp(-stok(st, id) / u.esneklik);

    return Math.max(1, Math.round(u.taban * oran));
}

function liste(c, p)
{
    var st = c.getServer().getStates();

    p.send("§6§lHal fiyatları §7(satmak için eline al, !hal sat)");

    for (var id in URUNLER)
    {
        var f = fiyat(st, id), yon = f < URUNLER[id].taban * 0.7 ? "§c" : "§a";

        p.send("§f" + URUNLER[id].ad + ": " + yon + f + " TL §8(taban " + URUNLER[id].taban + ")");
    }
}

function sat(c, p)
{
    var esya = p.getMainItem(), id = esya.isEmpty() ? "" : String(esya.getItem().getId());

    if (!URUNLER.hasOwnProperty(id)) { p.send("§cHal bu ürünü almıyor."); return; }

    var st = c.getServer().getStates(), adet = esya.getCount(), birim = fiyat(st, id);
    var yeniStok = stok(st, id) + adet;

    p.setMainItem(mappet.createItem("minecraft:air"));          // önce eşyayı al
    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + birim * adet);

    st.setNumber("rp_hal." + id, yeniStok);
    st.setNumber("rp_hal_an." + id, Date.now());

    p.send("§a" + adet + " " + URUNLER[id].ad + " sattın: +" + birim * adet + " TL. §7Yeni fiyat: " + fiyat(st, id) + " TL");
}
```
