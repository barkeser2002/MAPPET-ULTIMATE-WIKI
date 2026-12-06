# Rehber: Fareyle tahta oyunu: seç ve oyna

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](fareyle-tahta.md) · [sonraki](fareyle-tahta-3.md)

Geçerli hedefleri göstermek oyunu öğretir: seçili hücreye çerçeve, gidilebilecek hücrelere küçük nokta çizilir. Bunlar vurgu katmanındadır ve her tıklamada yeniden çizilir.

```javascript
function vurguCiz(g, s)
{
    g.removeAll();

    if (s.sec < 0) return;

    cerceve(g, s.sec, 0xffffdd00);

    for (var i = 0; i < s.hedefler.length; i++)
    {
        var h = s.hedefler[i];

        g.rect(hx(h) + CS / 2 - 2, hy(h) + CS / 2 - 2, 4, 4, 0xaa66ff66);
    }
}
```

Bilgisayar hamlesi: rakip hamleyi oyuncunun hamlesiyle aynı çağrıda hesaplamak ekranı dondurur ve oyuncu kendi hamlesini görmeden karşı hamleyi görür. `arcade.js` oyuncunun hamlesini çizer, durumu "düşünüyor" diye işaretler ve karşı hamleyi birkaç tick sonraya zamanlar:

```javascript
// işleyicide, oyuncunun hamlesinden sonra
s.think = true;
kaydet(ad, s);
c.setValue("oyunAd", ad);
c.scheduleScript("rakipOynar", 8);

function rakipOynar(c)
{
    var p = c.getSubject();

    if (!p) { var a = c.getValue("oyunAd"); if (a) p = c.getServer().getPlayer(a); }
    if (!p) return;

    var ad = String(p.getName()), s = yukle(ad);

    if (!s || !s.think || s.ph !== "play") return;

    s.think = false;

    var m = hamleSec(s);

    if (m >= 0) hamleUygula(s, m);

    kaydet(ad, s);

    var ctx = p.getUIContext();

    if (ctx && !ctx.isClosed()) { tahtaCiz(ctx.get("board"), s); ctx.sendToPlayer(); }
}
```

"Düşünüyor" bayrağı açıkken oyuncunun tıklamaları yok sayılır; yoksa oyuncu sıra kendisinde değilken ikinci hamleyi yapar.

Dikkat edilecekler:

- Sağ tık ile sol tıkı ayırmak için beşinci değeri (`dugme`) kullan; örneğin sağ tık seçimi bıraksın.
