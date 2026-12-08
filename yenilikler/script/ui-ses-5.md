# Script arayüzü ses bileşeni (sound)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](ui-ses-4.md)

Editör önizlemesi neden ses çalmaz: editörün canlı önizlemesi `GuiUIPanel.PreviewUIContext` ile çalışır. Bu sınıf yalnızca `sendToServer`, `sendKey`, `sendContext` ve `close` metotlarını ezer. `GuiUserInterface` ekranı (ve dolayısıyla `tickSounds`/`stopSounds` çağrısı) önizlemede kullanılmaz, bu yüzden `tick()` hiç çağrılmaz ve ses başlamaz. Ses sadece gerçek bir `GuiUserInterface` açıldığında çalar.

Sunucu tarafı: `UIScriptExporter` ve `UIScriptImporter` ses bileşenini `sound(...)`, `category(...)`, `volume(...)`, `pitch(...)` gibi çağrılara dönüştürüp geri okur (`applySoundCall`). Bu yüzden arayüz script'e dışa aktarılabilir.

## Sınırlar ve dikkat edilecekler

- Ses yalnızca arayüzü açık olan oyuncuda çalar. Herkese ya da dünyaya ses için `c.getWorld()` üzerindeki ses metotlarını kullanın (bu konunun dışında).
- Editör önizlemesinde ses duyulmaz; sesi test etmek için arayüzü oyunda açın.
- Ses adı küçük harf, en fazla bir `:` ve boşluksuz olmalı. `Minecraft:Music` ya da `music menu` çalmaz.
- Volume 0–1 dışındaysa kırpılır; NaN ise 0 olur. Pitch 0.5–2 dışındaysa kırpılır; NaN ise 1 olur. Bilinmeyen kategori `master` olur.
- Ses olayı oyunda yoksa hata vermez, sessiz kalır. Yazım hatasını kendiniz kontrol edin.
- `stop()` yalnızca kurulum sırasında "bekle" anlamına gelir; arayüz açıkken çağrılırsa sesi hemen durdurur.
- Döngü (`loop`) bir ses sistemi tarafından duyulmuyorsa (ör. hacim 0 olduğunda) her 1 saniyede yeniden denenir.
- Arayüz birden fazla ses bileşeni içerebilir; her biri ayrı çalar ve ayrı durdurulur.
