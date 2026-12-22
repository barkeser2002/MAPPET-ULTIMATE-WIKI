# PolatCiftPortal.js — main() (satır 565)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
    try { yerde = !!hedef.getMinecraftEntity().field_70122_E; } catch (err) {}

    // Zemin yüksekliği: yerdeyse oyuncunun ayağı, havadaysa altındaki zemin
    var y0 = yerde ? pos.y : zeminBul(dunya ? dunya : c.getWorld(), pos.x, pos.y, pos.z);

    var S = {
        x: Math.floor(pos.x) + 0.5,
        z: Math.floor(pos.z) + 0.5,
        y0: y0,                    // yerin (ayak) yüksekliği
        gecis: 0,                  // kaç geçiş yapıldı
        son: 0                     // son geçişin tick'i
    };

    duyur(c, p, hedef, "§4§lStrength Gücü Aktif Edildi! Artık " + hedefAd + " Portal Döngüsüne Kapıldı");

    // YAKALANMA ANI: oyuncu hâlâ ilk konumundayken kafes + girdap patlaması (v3)
    yakalaPatlama(dunya ? dunya : c.getWorld(), pos.x, pos.y, pos.z);

    // Zeminden HAVAYA_CIK blok yukarıda değilse önce o yüksekliğe çıkar
    // ("yerde mi" okunamasa bile çalışsın diye zemin yüksekliğine göre karar verilir)
    var yukseklik = pos.y - y0;

    if (DEBUG) p.send("§e[portal] yerde=" + yerde + " zemin=" + y0.toFixed(2) + " oyuncu=" + pos.y.toFixed(2) + " yukseklik=" + yukseklik.toFixed(2));

    if (yukseklik < HAVAYA_CIK - 0.5)
    {
        var hy = y0 + HAVAYA_CIK;

        // 1) Normal Minecraft /tp komutuyla havaya çıkar (en güvenilir yol)
        try
        {
            c.executeCommand("tp " + hedefAd + " " + S.x.toFixed(2) + " " + hy.toFixed(2) + " " + S.z.toFixed(2));
        }
        catch (err)
        {
            mappet.getLogger().error("cift_portal_dongu tp komutu hatasi: " + err);
        }
```
