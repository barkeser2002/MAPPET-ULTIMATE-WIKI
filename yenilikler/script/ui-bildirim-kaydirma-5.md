# Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](ui-bildirim-kaydirma-4.md)

**Bileşen (sunucu ve istemci):** `UILayoutComponent` ve `UIStringListComponent` hedefi `ScrollTo` anahtarıyla NBT'ye yazar; istemcide `applyProperty` aynı anahtarı işler.

## Sınırlar ve dikkat edilecekler

- Bildirim yalnızca açık bir script UI'da görünür. UI kapalıysa ya da oyuncu sunucu tarafında `EntityPlayerMP` değilse hiçbir şey gönderilmez.
- Bildirim fazla gelirse en eski görünenler hemen kaybolur (en fazla 4). Uzun mesajlar 6 satırda kesilir.
- `scrollTo` / `scrollToEnd` yalnızca `scroll()` açık kolonda ve liste bileşeninde anlamlıdır. `uiContext.get(...)` tipini `UIComponent` olarak döner; başka bir bileşende bu metodu çağırmak script hatası verir (JavaScript'te metot yok).
- Aynı handler'da hem `values(...)` hem kaydırma çağrılırsa liste yeni içeriğe göre kaydırılır.
- `scrollToEnd` yalnızca "sona" gider; belirli bir öğeye değil.
- Oyuncunun pencereyi yeniden boyutlandırması gerekmez; kaydırma, değişiklik oyuncuya ulaşınca hemen uygulanır.
