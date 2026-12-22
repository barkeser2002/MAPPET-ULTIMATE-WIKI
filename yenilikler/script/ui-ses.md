# Script arayüzü ses bileşeni (sound)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](ui-ses-2.md)

Script arayüzüne görünmez bir ses bileşeni ekler. Ses, arayüzü açık tutan oyuncunun istemcisinde çalar; arayüz kapanınca durur. Arayüz müziği, buton tıklama sesi ya da başka bir ses olayını arayüzle birlikte çalmak için kullanılır. Kullanıcı: script yazan harita yapımcısı ve sunucu sahibi.

## Nasıl kullanılır

1. Script içinde arayüzü `mappet.createUI(...)` ile oluşturun.
2. `ui.sound("ses:olayi")` ile bileşeni ekleyin. Dönen `UISoundComponent` üzerinde ayarları zincirleme yapın.
3. Arayüzü `c.getSubject().openUI(ui)` ile açın. Ses, arayüz ilk çizildiğinde başlar (`playing` varsayılan olarak `true`).
4. Sonradan değiştirmek için bileşene `uiContext.get("id")` ile erişin. `get` `UIComponent` döndürür; nesnenin gerçek tipi `UISoundComponent` olduğu için ses metotları (`play()`, `stop()`, `volume(...)`) doğrudan çağrılır.

Kurallar (koddan):
- Ses sadece arayüz açıkken çalar. Arayüz kapanınca (`GuiUserInterface.onGuiClosed`) `stopSounds()` çağrılır ve ses kalıcı olarak durur.
- Ses dünyaya konumlandırılmaz; oyuncunun bulunduğu yerden bağımsız aynı duyulur.
- Ses sunucuda değil istemcide çalar. Sunucu, sesin çalıp çalmadığını bilmez.
- Editör canlı önizlemesinde ses çalmaz (bkz. "Arayüz nasıl çalışır").
- Oyuncunun kendi ses kaydırıcıları (master, music vb.) yine geçerlidir.

## Script API

Ses bileşeni `IMappetUIBuilder.sound(String)` ile oluşturulur; geri dönen nesne `UISoundComponent` tipindedir. Aşağıdaki metotlar bu nesnede çağrılır. Her metot değiştirilen bileşeni geri döndürür (zincirleme mümkün).
