# Örnek: Banka ve günlük faiz

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](banka-3.md) · [sonraki](banka-5.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son !== "yatir" && son !== "cek" && son !== "hepsi") return;

    // Tutarı istemci gönderir: güvenme, sunucudaki bakiyeyle karşılaştır
    var tutar = son === "hepsi" ? oku(p, PARA) : Math.floor(ctx.getData().getDouble("tutar"));
    var kaynak = son === "cek" ? BANKA : PARA, hedef = son === "cek" ? PARA : BANKA;
    var not = "§cGeçersiz tutar.";

    if (tutar >= 1 && tutar > oku(p, kaynak)) not = "§cBu kadar paran yok.";
    else if (tutar >= 1)
    {
        var st = p.getStates();

        if (hedef === BANKA) sayacKaydir(p, tutar);

        st.setNumber(kaynak, oku(p, kaynak) - tutar);
        st.setNumber(hedef, oku(p, hedef) + tutar);
        not = "§a" + tutar + " TL " + (son === "cek" ? "çekildi." : "yatırıldı.");
    }

    ctx.get("ozet").label(ozet(p));
    ctx.get("not").label(not);
}
```

## Ayarlar

- `GUNLUK_FAIZ`: günlük oran. 0.01 yüzde 1 demektir.
- `EN_COK_GUN`: oyuncu uzun süre girmezse en çok kaç günün faizi verilir.
- `FAIZ_TAVANI`: bir seferde verilecek en büyük faiz.

## Nasıl çalışır

- Faiz için döngü kurulmaz. `faizIsle`, menü açılınca son hesaptan beri geçen tam günleri sayar ve artan saatleri sonraki güne bırakır.
- `sayacKaydir`, yeni yatan paranın geçmiş saatler için faiz almasını önler. Bu olmasa aynı para gün bitmeden hesaptan hesaba gezer ve her hesapta bir günlük faiz kazanırdı.
- Tutarı istemci yollar ve bozuk olabilir. `handler` tutarı her zaman sunucudaki bakiyeyle karşılaştırır.
