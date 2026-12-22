# Örnek: Para çeki

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](para-ceki-2.md) · [sonraki](para-ceki-4.md)

## Kod (devam)

```javascript
// Elde çekle sağ tık
function boz(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) !== "main") return;

    var e = p.getMainItem();

    if (e.isEmpty() || !e.hasData()) return;

    var no = String(e.getData().getString("RpCek"));

    if (!no) return;                           // sıradan kâğıt

    c.cancel();

    var sunucu = c.getServer().getStates(), anahtar = "rp_cek." + no;
    var tutar = Math.floor(sunucu.getNumber(anahtar));

    if (tutar < 1) { p.send("§cBu çek geçersiz ya da daha önce bozdurulmuş."); return; }

    sunucu.reset(anahtar);                     // önce kaydı sil, sonra öde
    p.setMainItem(mappet.createItem("minecraft:air"));
    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + tutar);
    p.send("§aÇek bozduruldu: +" + tutar + " TL");
}
```

## Ayarlar

- `EN_AZ` ve `EN_COK`: bir çeke yazılabilecek en küçük ve en büyük tutar.

## Nasıl çalışır

- Tutar eşyanın üstünde değil, sunucu state'inde durur (`rp_cek.` ve çek numarası). Kâğıtta yalnız numara vardır. Birisi kâğıdı kopyalasa da çek bir kez bozulur.
- `boz` önce sunucudaki kaydı siler, sonra parayı verir.
- Numaranın sonundaki rastgele kısım, sıradaki çek numarasının tahmin edilmesini zorlaştırır.
- Sağ tık iki el için de gelebilir. `boz` yalnız ana eldeki çeke bakar.

Kaybolan ya da yanan çekin parası geri gelmez, kaydı da sunucu state'inde kalır. Bu, nakit para taşımanın riskidir.

## Geliştirme fikirleri

- Alıcı adı ekle: `!cek 500 Ahmet` yalnız o oyuncuya ödensin.
- Kayda tarih yaz, eski çekleri geçersiz say.
