# Örnek: Bilgi yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](bilgi-yarismasi-4.md)

## Kod (devam)

```javascript
function bitir(c, ad, ctx, s)
{
    var st = c.getServer().getPlayer(ad).getStates(), rekor = st.getNumber("bilgi_rekor");

    if (s.puan > rekor) st.setNumber("bilgi_rekor", s.puan);

    s.bekle = true;
    s.jeton = "";
    yaz(ad, s);
    ctx.get("ust").label("Yarışma bitti");
    ctx.get("soru").label("§l" + s.dogru + " doğru, " + s.puan + " puan" + (s.puan > rekor ? "  §eYeni rekor!" : "  §7Rekor: " + rekor));
    ctx.get("c_0").label("Tekrar oyna").background(0x2f6fde);

    for (var i = 1; i < 4; i++) ctx.get("c_" + i).visible(false);

    ctx.sendToPlayer();
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("c_") !== 0) return;

    if (s.jeton === "") { if (son === "c_0") main(c); return; }

    cevapla(c, ad, Number(son.substring(2)));
}
```

## Geliştirme fikirleri

- Sunucunun hikâyesinden sorular yazmak.
- Üç doğruya “yarı yarıya” jokeri vermek.

## İlgili sayfalar

- [Rehber: açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Rehber: gecikmeli çalıştırma](../../rehberler/zamanlama/gecikmeli-calistirma.md)
- [Rehber: rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
