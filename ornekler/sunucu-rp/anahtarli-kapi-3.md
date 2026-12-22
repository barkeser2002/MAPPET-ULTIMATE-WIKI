# Örnek: Anahtarlı kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](anahtarli-kapi-2.md) · [sonraki](anahtarli-kapi-4.md)

## Kod (devam)

```javascript
// Oyuncunun ekranı kapıyı açılmış sanır; üst yarıya tıklandıysa oyun alt yarıyı düzeltmez.
// Alt yarıyı aynı anda değiştirip geri koymak gerçek hâlini yeniden yollatır
function tazele(c)
{
    var blok = String(c.getValue("block")), x = Number(c.getValue("x")), y = Number(c.getValue("y")) - 1, z = Number(c.getValue("z"));

    if (!/_door$/.test(blok) || (Number(c.getValue("meta")) & 8) !== 8) return;

    var w = c.getWorld(), alt = w.getBlock(x, y, z);

    if (String(alt.getBlockId()) !== blok) return;

    w.setBlock(mappet.createBlockState(blok, alt.getMeta() ^ 4), x, y, z);
    w.setBlock(mappet.createBlockState(blok, alt.getMeta()), x, y, z);
}

// Kırılan kapının kaydı; kapının altındaki zemin kırılıyorsa da o kapının kaydı, çünkü kapı zeminle düşer
function kirilan(c, p)
{
    if (KAPI.test(String(c.getValue("block")))) return olaydan(c, p);

    var x = Number(c.getValue("x")), y = Number(c.getValue("y")) + 1, z = Number(c.getValue("z"));
    var ust = String(c.getWorld().getBlock(x, y, z).getBlockId());

    return /_door$/.test(ust) ? kapiAnahtari(p.getDimension(), ust, 0, x, y, z) : "";
}

// Kilitli kapıyı yalnız sahibi ve yetkili kırabilir; kırınca kilit silinir
function kirma(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var hepsi = oku(c), yer = kirilan(c, p), kilit = hepsi[yer];

    if (!kilit) return;

    if (kilit.sahip !== String(p.getUniqueId()) && p.getStates().getNumber("rp_yetkili") !== 1)
    {
        c.cancel();
        p.sendActionBar("§cBu kapı kilitli.");
        return;
    }

    delete hepsi[yer];
    yaz(c, hepsi);
}
```
