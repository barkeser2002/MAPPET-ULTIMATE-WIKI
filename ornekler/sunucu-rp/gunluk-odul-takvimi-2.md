# Örnek: Günlük ödül takvimi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](gunluk-odul-takvimi.md) · [sonraki](gunluk-odul-takvimi-3.md)

## Kod (devam)

```javascript
// Oyuncunun durumu: bugün aldı mı, sırada hangi gün var
function durum(p)
{
    var st = p.getStates(), son = st.getNumber("rp_gunluk_gun"), seri = Math.floor(st.getNumber("rp_gunluk_seri"));

    if (son < bugun() - 1) seri = 0;                       // bir gün kaçırdı: seri sıfırlanır

    return { aldi: son >= bugun(), seri: seri };           // >=: sunucu saati geri alınırsa ikinci ödül çıkmaz
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (["!gunluk", "!günlük"].indexOf(String(c.getValue("message") || "").trim().toLowerCase()) < 0) return;

    c.cancel();
    menuAc(c, p);
}

function hatirlat(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && !durum(p).aldi) p.send("§6Günlük ödülün hazır: §f!gunluk");
}

function menuAc(c, p)
{
    var d = durum(p), ui = mappet.createUI(c, "handler").background();
    var tamam = d.aldi ? ((d.seri - 1) % ODULLER.length) + 1 : d.seri % ODULLER.length;

    ui.label("§6§lGÜNLÜK ÖDÜL §7seri: " + d.seri).rx(0.5, -154).ry(0.5, -50).wh(308, 14);

    for (var i = 0; i < ODULLER.length; i++)
    {
        var o = ODULLER[i], renk = i < tamam ? "§a" : (i === tamam && !d.aldi ? "§e" : "§8");

        ui.label(renk + (i + 1) + ". gün").rx(0.5, -154 + i * 44).ry(0.5, -30).wh(42, 12);
        ui.label(renk + o.para + " TL").rx(0.5, -154 + i * 44).ry(0.5, -16).wh(42, 12);

        if (o.esya) ui.item(mappet.createItem(o.esya[0], o.esya[1])).rx(0.5, -148 + i * 44).ry(0.5, 0).wh(20, 20).enabled(false);
    }

    ui.button(d.aldi ? "Yarın tekrar gel" : "§aÖdülü al").id("al").enabled(!d.aldi).rx(0.5, -60).ry(0.5, 32).wh(120, 20);

    p.openUI(ui, true);
}
```
