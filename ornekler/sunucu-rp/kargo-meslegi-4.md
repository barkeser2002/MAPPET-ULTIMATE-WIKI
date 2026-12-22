# Örnek: Kargo mesleği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](kargo-meslegi-3.md) · [sonraki](kargo-meslegi-5.md)

## Kod (devam)

```javascript
function teslim(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!teslim" && m !== "!kargo-birak") return;

    c.cancel();

    var is = isOku(p), st = p.getStates();

    if (!is) { p.send("§cÜzerinde paket yok."); return; }
    if (m === "!kargo-birak") { st.reset("rp_kargo"); p.send("§7Paketi bıraktın."); return; }
    if (p.getDimension() !== is.boyut || uzaklik(p, is) > YARICAP) { p.send("§cAdreste değilsin."); return; }
    if (Date.now() > is.bitis) { st.reset("rp_kargo"); p.send("§cGeç kaldın, ücret yok."); return; }

    st.reset("rp_kargo");
    st.setNumber(PARA, st.getNumber(PARA) + is.ucret);
    st.add("rp_kargo_toplam", 1);
    p.send("§aTeslim edildi: +" + is.ucret + " TL §7(toplam " + Math.floor(st.getNumber("rp_kargo_toplam")) + " teslimat)");
}
```

## Ayarlar

- `ADRESLER`: teslimat noktaları. Depoyla aynı boyutta olmalı.
- `METRE_UCRETI`: blok başına ücret. En az 20 TL ödenir.
- `HIZ` ve `EK_SURE_SN`: süre hesabı. `HIZ` küçüldükçe süre uzar.
- `YARICAP`: adrese kaç blok yaklaşınca teslim sayılır. Yükseklik farkına bakılmaz.

## Nasıl çalışır

- `yolGoster` kendini saniyede bir yeniden zamanlar. Paketin bitiş anı değişmişse ya da paket yoksa durur, böylece iki gösterge üst üste binmez.
- Oyuncu çıkıp girerse gösterge süre bitene kadar onu bekler. Süre o yokken dolarsa eski paket yeni iş almasını engellemez.
- `yon`, hedefin açısından oyuncunun `getYaw` değerini çıkarır ve farkı ileri, sağda, geride, solda diye yazar.
