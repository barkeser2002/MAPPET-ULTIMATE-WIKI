# İlerleme çubuğu (progress bar) bileşeni

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](ui-ilerleme-3.md) · [sonraki](ui-ilerleme-5.md)

Notlar:
- `mappet.createUI(c, "handler")` işleyiciyi aynı script'teki `handler` fonksiyonuna bağlar.
- `openUI(ui)` ikinci parametre olmadan çağrılırsa varsayılan veri (`populateDefaultData`) yüklenmez; `openUI(ui, true)` ile yüklenir. Çubuk için bu fark önemli değildir.

## Script'ten değeri güncellemek (uiContext ile)

- İşleyicide (`handler`) `c.getSubject().getUIContext()` ile `IMappetUIContext` alınır. `getLast()` son tıklanan bileşenin id'sini verir.
- `uiContext.get("id")` bileşeni `UIComponent` olarak döndürür. Çalışma zamanında çubuğun `value`, `label`, `barColor` vb. metotları çağrılabilir.
- İşleyici bittiğinde yapılan değişiklikler otomatik olarak oyuncuya gönderilir. İşleyici dışında (ör. başka bir script'te) değişiklik yapıldıysa `uiContext.sendToPlayer()` çağrılmalıdır.
- `uiContext` `null` olabilir (UI kapatılmışsa); `if (uiContext)` kontrolü önerilir.
- `get("id")` var olmayan bir id için `null` döner; bu durumda `.value(...)` çağrısı hata verir.

## Ayarlar ve komutlar

Bu bileşenin McLib ayar ekranında ya da komut olarak ayarı yoktur. Yalnız script API'si ve GUI UI düzenleyicisinde (`mappet.gui.ui_editor.progress_*` anahtarları) vardır.

| Metot | Tür | Varsayılan | Not |
|---|---|---|---|
| `value(float)` | 0–1 | `0` | Kırpılır |
| `barColor(int)` | hex | oyuncu ana rengi | Alfa yoksa opak |
| `trackColor(int)` | hex | `0x88000000` | Boş kısım |
| `hasBackground(boolean)` | bool | `true` | Boş kısmı göster |
| `vertical(boolean)` | bool | `false` | Alttan yukarı |
| `smooth(boolean)` | bool | `true` | Kayarak git |
| `label(String)` | metin | `""` | Ortada |
| `color(int, boolean)` | hex, bool | varsayılan | Metin rengi ve gölge |
