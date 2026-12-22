# Örnek: Ses tahtası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](ses-tahtasi-3.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), data = ctx.getData();

    if (son === "ara")
    {
        var bulunan = suz(data.getString("ara"));

        ctx.get("liste").setValues(bulunan).selected(0);
        data.setString("liste", bulunan[0]);         // "Çal" yeni ilk satırı görsün
        return;
    }

    if (son === "sustur") { p.stopAllSounds(); return; }

    var ad = String(data.getString("liste"));

    if (ad.charAt(0) === "(") return;

    var seviye = Math.round(data.getDouble("seviye") * 100) / 100;
    var perde = Math.round(data.getDouble("perde") * 100) / 100;

    // Listeden seçmek de çalar: sesleri hızlıca gezmek için
    if (son === "cal" || son === "liste") p.playStaticSound("minecraft:" + ad, seviye, perde);
    else if (son === "kod") p.send("§fp.playStaticSound(\"minecraft:" + ad + "\", " + seviye + ", " + perde + ");");
}
```

## Geliştirme fikirleri

- Kendi kaynak paketindeki sesleri listeye eklemek.
- Beğenilen sesleri oyuncu durumunda favori olarak saklamak.

## İlgili sayfalar

- [Rehber: ses çalma](../../rehberler/efektler/ses-calma.md)
- [Rehber: bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
