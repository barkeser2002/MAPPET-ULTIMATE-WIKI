# UISoundComponent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Arayüz sesi: görünmezdir, yalnızca ekran açıkken ve yalnızca o oyuncuda çalar.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: `ui.sound("minecraft:music.menu")`
- Üst sınıf: [UIComponent](../UIComponent/index.md); oradaki yöntemler burada da çağrılır
- Ayrıca bak: [Yeni sürüm: arayüz sesi](../../yenilikler/script/ui-ses.md)

## Oynatma

- [`play`](play.md): Sesi baştan çalar
- [`stop`](stop.md): Sesi durdurur

## Ayarlar

- [`sound`](sound.md): Çalınacak oyun sesini değiştirir; ses çalıyorsa yenisi başlar
- [`volume`](volume.md): Ses düzeyini ayarlar: 0 sessiz, 1 tam
- [`pitch`](pitch.md): Perdeyi ayarlar: 0.5 kalın ve yavaş, 2 ince ve hızlı
- [`loop`](loop.md): Ses bitince baştan başlayıp başlamayacağını seçer
- [`category`](category.md): Sesi hangi ayar kaydırıcısının yöneteceğini seçer: `master` (olağan), `music`, `record`, `weather`, `block`, `hostile`, `neutral`, `player`, `ambient`, `voice`
