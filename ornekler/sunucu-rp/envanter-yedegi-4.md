# Örnek: Envanter yedeği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](envanter-yedegi-3.md) · [sonraki](envanter-yedegi-5.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !yetkili(p)) return;

    var ad = mappet.get("yedek.hedef." + p.getUniqueId()), h = ad ? c.getServer().getPlayer(String(ad)) : null;
    var an = Number(String(ctx.getLast()).split("_")[1]);

    p.closeUI();

    if (!h) { p.send("§cOyuncu çıkmış."); return; }
    if (h.getHp() <= 0) { p.send("§cOyuncu ölüm ekranında: yeniden doğmasını bekle."); return; }

    yukle(p, h, an);
}

function yukle(p, h, an)
{
    var l = oku(h), k = l.filter(function (q) { return q.an === an; })[0], esyalar = k ? esyalariOku(h, k) : null;

    if (!esyalar) { p.send("§cBu yedek artık yok."); return; }

    sil(h, l, k);                                          // aynı yedek iki kez yüklenip eşya çoğaltmasın
    yedekle(h, "yükleme öncesi");                          // yanlış yükleme geri alınabilsin

    var inv = h.getInventory();

    inv.clear();
    esyalar.forEach(function (e) { inv.setStack(e[0], mappet.createItemNBT(e[1])); });
    h.send("§aEnvanterin bir yetkili tarafından geri yüklendi.");
    p.send("§a" + h.getName() + " envanteri geri yüklendi.");
    mappet.getLogger().warning("yedek: " + p.getName() + " " + h.getName() + " envanterini yukledi");
}
```

## Ayarlar

- `EN_COK`: her türden kaç yedek saklanacağı. Menüye toplam altı satır sığar.
- `PARCA`: eşya metninin bir state'e yazılan en uzun parçası. 20000'den büyük yapma.
- `KAYIT`: yedeklerin durduğu state adının başı.
