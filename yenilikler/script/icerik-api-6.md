# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/10 · [önceki](icerik-api-5.md) · [sonraki](icerik-api-7.md)

- [`condition(ifade)`](../../api/IMappetEventBuilder/condition.md) tek değerle yazılırsa kapıdır: ifade doğru değilse event orada durur. Kollarla yazılırsa iki koldan biri çalışır, sonra ikisi de sıradaki adımla devam eder; `cancel()` ile biten kol orada durur.
- Her kol ayrı bir kurucudur. Dıştaki kurucuyu kol olarak veremezsin.
- [`cancel()`](../../api/IMappetEventBuilder/cancel.md) olayı iptal eder ve bulunduğu kolun son adımı olmalıdır. Bir `timer` adımından sonra olay çoktan geçmiştir, iptalin etkisi kalmaz.
- Koşulda oyuncunun state'i `state("ad", subject)`, sunucunun state'i `state("ad")` diye okunur. `"@s"` koşulda çalışmaz, komutta çalışır.
- [`script(...)`](../../api/IMappetEventBuilder/script.md) adımındaki script önceden var olmalıdır; yoksa hata alırsın. Çalışan script'in kendi adını da verebilirsin.
- [`event(...)`](../../api/IMappetEventBuilder/event.md) ve [`dialogue(...)`](../../api/IMappetEventBuilder/dialogue.md) adımındaki adın önceden var olması gerekmez; yanlış yazarsan da uyarı almazsın.
- Metodu olmayan düğüm türleri için [`node(tür, veri)`](../../api/IMappetEventBuilder/node.md) vardır.

Adımların tam tablosu: [tetik adımları kopya kâğıdı](../../kopya-kagidi/tetik-adimlari.md).

## Kayıtlı arayüz, HUD ve video

Kaydedilen arayüz, onu hangi script'in hangi fonksiyonunun yönettiğini de saklar. Sonradan yalnız adıyla açılır, düğmeleri çalışmaya devam eder.

```javascript
var ui = mappet.createUI("market", "tikla").background();
ui.button("Satın al").id("al").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
c.getServer().getUIs().set("market", ui);

c.getPlayer().openUI(mappet.getUI("market"));
```
