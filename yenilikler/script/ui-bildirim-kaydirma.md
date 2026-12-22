# Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](ui-bildirim-kaydirma-2.md)

Script UI (`mappet.createUI(...)`) içinde oyuncuya kısa bildirim göstermek (`uiContext.notify`) ve kaydırma alanlarını (kolon düzeni ve metin listesi) script'ten kaydırmak için kullanılır. Harita yapımcısı, UI handler script'lerinde kullanır. Bildirim, UI açıkken ekranın sağ üstünde çıkar.

## Nasıl kullanılır

- Bildirim: UI handler script'inde (`function handler(c)` içinde) ya da başka bir script'te `uiContext` üzerinden `notify(...)` çağır. Mesaj hemen gönderilir; `sendToPlayer()` gerekmez.
- Bildirim, UI kapandıysa gösterilmez. Metin boşsa (veya yalnızca boşluksa) gönderilmez.
- Kaydırma: kaydırılabilir bir kolon (`scroll()` açık olan `column`/`layout`) veya bir metin listesi (`stringList(...)`) için `uiContext.get("id")` ile bileşeni al, `scrollTo(...)` ya da `scrollToEnd()` çağır. Değişiklik, handler script'i bittiğinde oyuncuya gider (diğer bileşen değişiklikleri gibi).
- Bileşenin `id(...)` değeri olmalıdır; `get` yalnızca ID ile bulur.

## Script API

### `notify(String text)` — `IMappetUIContext` (`uiContext`)

- `text`: gösterilecek metin. Kırpma ve temizleme: `\r` silinir, baş/son boşluklar atılır, en fazla **256** karakter (`UIToastQueue.MAX_LENGTH`). `\n` yeni satır başlatır.
- Renk: oyuncunun McLib ana rengi (`McLib.primaryColor`).
- Süre: varsayılan **3000 ms**.
- Dönüş: yok (`void`).

### `notify(String text, int color)` — `IMappetUIContext`

- `color`: RGB, şeritin rengi (örn. `0x55ff55` yeşil). Alfa değeri yok sayılır (`0xff000000 | color`).
- Süre: 3000 ms.
