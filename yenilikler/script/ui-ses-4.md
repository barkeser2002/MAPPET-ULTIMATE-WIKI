# Script arayüzü ses bileşeni (sound)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](ui-ses-3.md) · [sonraki](ui-ses-5.md)

## Arayüz nasıl çalışır

Ses bileşeni `create()` içinde görünmez bir `GuiUISoundElement` üretir ve `UIContext.registerSound` ile kaydeder. Bu öğe `IUISoundPlayer` arayüzünü uygular:

| Metot | Ne zaman çağrılır | Ne yapar |
|---|---|---|
| `tick()` | `GuiUserInterface.drawScreen` içinde her kare (`UIContext.tickSounds`) | Bekleyen sesi başlatır; döngüde ses duyulmuyorsa her 1 sn'de yeniden dener |
| `stop()` | `GuiUserInterface.onGuiClosed` içinde (`UIContext.stopSounds`) | Sesi durdurur ve bir daha başlatmaz |

Adım adım (koddan):
1. Bileşen oluşturulurken `playing` değeri bekleyen başlatma olarak alınır. İlk `tick()` sesi başlatır.
2. Script bir özelliği değiştirince (`Sound`, `Loop`, `Category`, `Playing`) `applyProperty` çağrılır ve öğe `restart()` ile sesi durdurup yeniden değerlendirir.
3. Ses olayı oyunda yoksa (`SoundHandler.getAccessor` boş döner) bir kez işaretlenir ve bir daha denenmez. Yeniden denemek için bu dört özelliğin birinin değişmesi gerekir.
4. Ses adı geçersizse (`isPlayable` yanlış) sessizce çalmaz.
5. Ses, `SoundCategory.getByName` ile seçilen kategoride çalar; kategori bulunamazsa `MASTER` kullanılır.
6. `tick()` çağrılmayı bıraktığında (ör. ekran donmuş) ses `TIMEOUT` (2 sn) sonra kendiliğinden durur (`isAbandoned`). Bu, ekran kapanmadan kaldığında bir güvenlik ağıdır.
