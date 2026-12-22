# EnventerCalByPolat.js — handler() (satır 164)

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
// --- UI içindeki tıklamaları işler ---
function handler(c)
{
    var hirsiz = c.getSubject();
    var ctx = hirsiz.getUIContext();
    var durum = hirsiz.getStates();

    if (ctx.isClosed())
    {
        durum.reset("envcal_hedef");
        durum.reset("envcal_slot");
        return;
    }

    var son = ctx.getLast();

    if (!son)
    {
        return;
    }

    var hedefAdi = durum.getString("envcal_hedef");
    var hedef = hedefAdi ? c.getServer().getPlayer(hedefAdi) : null;

    // --- Bir slota tıklandı: seç ---
    if (son.charAt(0) === "s" && son !== "secili")
    {
        var slot = parseInt(son.substring(1), 10);

        if (isNaN(slot) || !hedef)
        {
            return;
        }

        var st = hedef.getInventory().getStack(slot);

        if (!st || st.isEmpty())
        {
            ctx.get("secili").label("Seçili: - (slot artık boş)");
            durum.setNumber("envcal_slot", -1);
            return;
        }

        durum.setNumber("envcal_slot", slot);
        ctx.get("secili").label("Seçili: " + esyaAdi(st));

        // Vurgu çerçevesi (en iyi çaba - yenilenmezse yukarıdaki yazı yine doğru)
        try
        {
            var k = slotKonum(slot);
            var g = ctx.get("vurgu");

            g.removeAll();
            g.rect(k.x - IZGARA_X - 1, k.y - IZGARA_Y - 1, SLOT_BOYUT + 2, SLOT_BOYUT + 2, 0xaaffdd00);
        }
        catch (err)
        {
            mappet.getLogger().error("envanter_cal vurgu hata: " + err);
        }

        return;
    }

    // --- "Çal!" butonu ---
    if (son === "cal")
    {
        var secilen = durum.getNumber("envcal_slot");
```
