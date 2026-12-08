# İlerleme çubuğu (progress bar) bileşeni

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](ui-ilerleme-2.md)

Script ile yapılan arayüzde 0 (boş) ile 1 (dolu) arasında bir değeri gösteren çubuk. Ortasında isteğe bağlı bir etiket çizilir. Oyuncu çubuğu değiştiremez; değeri script, `value(...)` ile günceller ve çubuk yeni değere kayarak gider. Harita yapımcısı (script yazan) kullanır.

## Nasıl kullanılır

1. `mappet.createUI(c, "handler")` ile UI oluştur (işleyici fonksiyon adı verilirse oyuncu girdilerini o fonksiyon alır).
2. `ui.progress(değer)` ile çubuğu ekle. Değer verilmezse `ui.progress()` çubuğu 0 ile açar.
3. Çubuğa `.id("ad")` ver; işleyicide `uiContext.get("ad")` ile geri bulursun.
4. Konum ve boyutu `rxy`, `wh`, `anchor` ile ver (genel UI bileşen metotları).
5. Renk, etiket, yön gibi ayarları zincirle (aşağıdaki tablo).
6. `c.getSubject().openUI(ui)` ile aç.

## Script API

### `progress()` — `IMappetUIBuilder`

- Boş (0) bir ilerleme çubuğu ekler. `progress(0)` ile aynıdır.
- Dönüş: `UIProgressComponent`.

```js
var bar = ui.progress();
```

### `progress(float value)` — `IMappetUIBuilder`

- `value`: 0 (boş) ile 1 (dolu) arası. Aralık dışı değerler kırpılır (`UIProgressMath.clamp`): 0'dan küçük ya da NaN olanlar 0, 1'den büyük olanlar 1 olur.
- Dönüş: `UIProgressComponent`. Çubuk ui'nin çocuğu olarak eklenir.

```js
var bar = ui.progress(0.25).id("bar");
```

### `value(float value)` — `UIProgressComponent`

- Değeri ayarlar (kırpılır). Değişiklik istemciye gider ve çubuk kayarak yeni yere gider (`smooth` açıksa).
- Dönüş: `UIProgressComponent`.
- Handler içinde `uiContext.get("bar").value(0.5)` yazılması yeterlidir; handler bitince değişiklik otomatik gönderilir.
