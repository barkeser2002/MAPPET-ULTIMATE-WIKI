# Rehber: Envanter arayüzü: başkasının eşyalarını gösterme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](envanter-arayuzu.md) · [sonraki](envanter-arayuzu-3.md)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast() || "");
    var durum = p.getStates();
    var hedef = c.getServer().getPlayer(durum.getString("env_hedef"));

    if (son.charAt(0) === "s")
    {
        var slot = parseInt(son.substring(1), 10);

        if (isNaN(slot) || !hedef) return;

        var st = hedef.getInventory().getStack(slot);

        if (!st || st.isEmpty()) { ctx.get("secili").label("Seçili: - (yuva artık boş)"); return; }

        durum.setNumber("env_slot", slot);
        ctx.get("secili").label("Seçili: " + st.getDisplayName());
        return;
    }

    if (son === "al") al(p, hedef, ctx, durum);
}
```

Alma işlemi: menü açıkken hedef eşyayı atmış ya da yerini değiştirmiş olabilir. Bu yüzden işlem anında yuva yeniden okunur.

```javascript
function al(p, hedef, ctx, durum)
{
    var slot = durum.getNumber("env_slot");

    if (slot < 0) { p.send("§eÖnce bir eşya seç."); return; }
    if (!hedef) { p.send("§cOyuncu çevrimdışı."); return; }

    var env = hedef.getInventory();
    var mevcut = env.getStack(slot);

    if (!mevcut || mevcut.isEmpty()) { p.send("§cBu yuva artık boş."); return; }

    var alinan = env.removeStack(slot);

    p.giveItem(alinan, true, true);

    ctx.get("i" + slot).visible(false);
    ctx.get("s" + slot).visible(false);
    ctx.get("secili").label("Seçili: -");
    durum.setNumber("env_slot", -1);
}
```

Alınan yuvanın bileşenleri silinmez, gizlenir; menüyü yeniden kurmaya gerek kalmaz.
