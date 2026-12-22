# Örnek: Işınlanma noktaları

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](warp-noktalari.md) · [sonraki](warp-noktalari-3.md)

## Kod (devam)

```javascript
// Her noktayı tıklanabilir satır olarak yazar
function liste(c, p)
{
    var w = oku(c), adlar = Object.keys(w).sort();

    p.send(adlar.length ? "§6§lIşınlanma noktaları §7(tıkla)" : "§7Henüz nokta yok.");

    adlar.forEach(function (ad)
    {
        var m = mappet.createCompound();

        m.setString("text", "§e> " + ad + (w[ad].ucret > 0 ? " §7(" + w[ad].ucret + " TL)" : ""));
        m.setNBT("clickEvent", '{action:"run_command",value:"!warp ' + ad + '"}');
        p.sendRaw(m);
    });
}

function yetkiliMi(p)
{
    if (p.getStates().getNumber("rp_yetkili") === 1) return true;

    p.send("§cBu komut için yetkin yok.");

    return false;
}

function ekle(c, p, ad, ucret)
{
    if (!yetkiliMi(p)) return;

    // Ad tıklama komutuna yazılıyor: yalnız harf ve rakama izin ver
    if (!/^[a-z0-9]{2,16}$/.test(String(ad || "")) || ad === "ekle" || ad === "sil" || !/^\d{1,6}$/.test(String(ucret || "0")))
    {
        p.send("§7Kullanım: §f!warp ekle <ad> [ücret] §7(ad: küçük harf ve rakam)");
        return;
    }

    if (Math.abs(p.getDimension()) > 1) { p.send("§cNokta yalnız ana dünya, Nether ya da End'de olabilir."); return; }

    var w = oku(c), pos = p.getPosition();

    w[ad] = { x: pos.x, y: pos.y, z: pos.z, yaw: p.getYaw(), boyut: p.getDimension(), ucret: parseInt(ucret || "0", 10) };
    yaz(c, w);
    p.send("§a" + ad + " eklendi.");
}

function sil(c, p, ad)
{
    if (!yetkiliMi(p)) return;

    var w = oku(c);

    if (!w.hasOwnProperty(ad)) { p.send("§cBöyle bir nokta yok."); return; }

    delete w[ad];
    yaz(c, w);
    p.send("§7" + ad + " silindi.");
}
```
