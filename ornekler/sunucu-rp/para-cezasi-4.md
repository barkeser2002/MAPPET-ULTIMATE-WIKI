# Örnek: Para cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](para-cezasi-3.md) · [sonraki](para-cezasi-5.md)

## Kod (devam)

```javascript
function odeHandler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var an = Number(String(ctx.getLast()).split("_")[1]), l = oku(p), k = l.filter(function (q) { return q.an === an; })[0], st = p.getStates();

    if (!k) return;

    var tutar = borc(k);

    if (st.getNumber(PARA) < tutar) { p.send("§cYetersiz para: " + tutar + " TL gerekiyor."); return; }

    yaz(p, l.filter(function (q) { return q !== k; }));
    st.setNumber(PARA, st.getNumber(PARA) - tutar);
    c.getServer().getStates().add(KASA, tutar);
    p.send("§aCeza ödendi: " + k.ad);
    odemeMenusu(c, p);
}
```

## Ayarlar

- `TARIFE`: ceza adları ve tutarları. Menüye altı satır sığar.
- `GECIKME_GUN` ve `GECIKME_ORANI`: artışın kaç gün sonra ve ne kadar olacağı.
- `EN_COK`: bir oyuncunun aynı anda taşıyabileceği ödenmemiş ceza sayısı.
- `PARA` ve `KASA`: paranın alındığı oyuncu state'i ve biriktiği sunucu state'i.

## Nasıl çalışır

- Gecikme için zamanlayıcı yoktur. `borc`, cezanın yazıldığı ana bakıp tutarı her sorulduğunda yeniden hesaplar.
- `closeUI` menüyü hemen kapatmaz, oyuncuya kapat isteği yollar. Arada gelen ikinci tık ikinci cezayı yazmasın diye `yazHandler` hedefi ilk tıkta siler.
- Ödeme butonunun kimliğinde cezanın yazıldığı an vardır (`ode_<an>`). Aynı buton iki kez gelse de ceza listede bulunmaz, para bir kez kesilir.
- Menü ilk altı cezayı gösterir. Ödedikçe sıradakiler görünür.
