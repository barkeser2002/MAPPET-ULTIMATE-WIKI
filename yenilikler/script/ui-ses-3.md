# Script arayüzü ses bileşeni (sound)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](ui-ses-2.md) · [sonraki](ui-ses-4.md)

### `play()` — `UISoundComponent`

Sesi baştan çalar. Zaten çalıyorsa baştan başlar.

```js
uiContext.get("click").play();
```

### `stop()` — `UISoundComponent`

Sesi durdurur. Arayüz kurulurken çağrılırsa ses, arayüz açılınca çalmak yerine `play()` çağrılana kadar bekler.

```js
uiContext.get("music").stop();
```

## Ayarlar ve komutlar

Bu bileşen için ayrı bir McLib ayar anahtarı ya da komut bulunmadı. Ayarlar arayüz editöründeki "Ses" alanlarıdır (`GuiUIPanel`, bir ses bileşeni seçildiğinde görünür):

| Editör alanı (en_US → tr_TR) | Lang anahtarı | Bileşen alanı / metodu | Varsayılan | Aralık |
|---|---|---|---|---|
| Sound event → Ses olayı | `mappet.gui.ui_editor.sound_event` | `sound` / `sound(String)` | boş | metin |
| Volume (0-1) and pitch (0.5-2) → Ses düzeyi (0-1) ve perde (0.5-2) | `mappet.gui.ui_editor.sound_volume_pitch` | `volume` / `pitch` | 1 / 1 | 0–1 / 0.5–2 |
| Volume slider (category) → Ses ayarı (kategori) | `mappet.gui.ui_editor.sound_category` | `category` | `master` | 10 kategori |
| Loop → Döngü | `mappet.gui.ui_editor.sound_loop` | `loop` | kapalı | aç/kapa |
| Play when the UI opens → Arayüz açılınca çal | `mappet.gui.ui_editor.sound_autoplay` | `playing` | açık | aç/kapa |

Editörün ipucu metni: "Plays only in the opened UI." / "Yalnızca açılan arayüzde çalar." (`mappet.gui.ui_editor.sound_preview_hint`).

Editörde ses bileşeni görünmezdir: boyutu 0×0 ve yerleşimde yer kaplamaz. Editöre eklenince varsayılan ses `minecraft:ui.button.click` olur (`GuiUIPanel`).

Sayısal sınırlar (`UISoundSettings`, koddan):

| Sabit | Değer |
|---|---|
| `MAX_VOLUME` | 1 |
| `MIN_PITCH` / `MAX_PITCH` | 0.5 / 2 |
| `DEFAULT_CATEGORY` | `master` |
| `TIMEOUT` (ms) | 2000 |
