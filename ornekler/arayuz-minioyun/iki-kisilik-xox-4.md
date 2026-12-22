# Örnek: İki kişilik XOX

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](iki-kisilik-xox-3.md) · [sonraki](iki-kisilik-xox-5.md)

## Kod (devam)

```javascript
function cevapIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());
    var ham = mappet.get("xox2.davet." + ad);

    if (!ctx || !ham) return;

    var kabul = !ctx.isClosed() && String(ctx.getLast()) === "kabul", davet = JSON.parse(String(ham));
    var rakip = c.getServer().getPlayer(davet.kimden);

    mappet.set("xox2.davet." + ad, null);    // davet tek kullanımlık: kapanış olayı ikinci kez işlemez

    if (!ctx.isClosed()) p.closeUI();

    if (!kabul || !rakip || davet.bitis < Date.now())
    {
        if (rakip) rakip.send("§e" + ad + " daveti kabul etmedi.");
        else p.send("§eDavet eden oyuncu çıktı.");

        return;
    }

    var acik = rakip.getUIContext();

    // Davet eden bu arada başkasıyla oyuna başladıysa onun tahtasını kapatma
    if (acik && !acik.isClosed()) { p.send("§e" + davet.kimden + " şu an başka bir menüde."); return; }

    var o = { no: String(Date.now()) + Math.floor(Math.random() * 1000), ad: [davet.kimden, ad], t: [0, 0, 0, 0, 0, 0, 0, 0, 0], sira: 0, ilk: 0, skor: [0, 0], bitti: false };

    odaYaz(o);
    tahtaAc(c, rakip, o);
    tahtaAc(c, p, o);
    herkeseCiz(c, o);
}
```
