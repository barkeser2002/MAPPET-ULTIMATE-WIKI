# Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](ui-bildirim-kaydirma-4.md)

**Bileşen (sunucu ve istemci):** `UILayoutComponent` ve `UIStringListComponent` hedefi `ScrollTo` anahtarıyla NBT'ye yazar; istemcide `applyProperty` aynı anahtarı işler.

## Sınırlar ve dikkat edilecekler

- Bildirim yalnızca açık bir script UI'da görünür. UI kapalıysa ya da oyuncu sunucu tarafında `EntityPlayerMP` değilse hiçbir şey gönderilmez.
- Bildirim fazla gelirse en eski görünenler hemen kaybolur (en fazla 4). Uzun mesajlar 6 satırda kesilir.
- `scrollTo` / `scrollToEnd` yalnızca `scroll()` açık kolonda ve liste bileşeninde anlamlıdır. `uiContext.get(...)` tipini `UIComponent` olarak döner; başka bir bileşende bu metodu çağırmak script hatası verir (JavaScript'te metot yok).
- Liste kaydırması, `values(...)` ile aynı handler'da değiştirildiyse yeni içerik sayılır; bunun için kaydırma istemcide yeniden boyutlandırmaya kadar bekler.
- `scrollToEnd` yalnızca "sona" gider; belirli bir öğeye değil.
- Kaydırma ofseti, istemcide ekran değişince bekleyen olarak tutulur; ekran yeniden boyutlanmazsa uygulanmaz.
- UIBindingRule (Aralık değişikliği): özellik adları artık `Locale.ROOT` ile küçük harfe çevrilir (`UIBindingRule` kurucusu ve `deserializeNBT`). Bu, Türkçe yerel ayarda `I` harfinin yanlış dönüşmesini önler; kullanıcıya görünen bir davranış değişikliği değildir.
