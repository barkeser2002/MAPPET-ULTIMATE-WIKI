# Titanpoweramasyali.js — analiz

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Güç kapalıyken yumruk normaldir. Açıkken saldırı olayında `mp event trigger` komutu, istenirse güç sahibinin konumundan çalıştırılır. Panel durum, ayarlar, tanı ve rehber sekmelerinden oluşur.

## Giriş noktaları
- [main()](main.md): gücü açar ya da kapatır.
- [ac()](ac.md): yalnızca açar.
- [kapat()](kapat.md): yalnızca kapatır.
- [yumruk()](yumruk.md): saldırı ya da hasar tetikleyicisi.
- [panel()](panel.md): ayar panelini açar.

## Ayarlar
- `CFG.yetkililer` (`["oyuncuadi"]`): Titan Power'i acip kapatabilen / tetikleyebilen isimler
- `CFG.oyuncuOlarak` (`true`): true: komut "execute <oyuncu> ~ ~ ~ ..." ile OyuncuAdi'nin konumundan calisir
- `CFG.rol` (`"subject"`): olayda saldiran kimdir: subject | object | auto (kalibrasyon ogrenir)
- `CFG.bekleme` (`150`): ayni yumrugun iki kez tetiklenmesini onleyen bekleme (ms)
- `CFG.girisKapali` (`false`): true: sunucu acilinca / oyuncu girince Titan Power kapali baslasin
- `CW` (`384`): icerik satir genisligi

## Dikkat
- `yumruk` fonksiyonu Mappet'in saldırı olayına bağlanmadan komut tetiklenmez.
- Tetiklediği `ChosenOneAtesParcala` olayı sunucunuzda yoksa komutu ayarlardan değiştirin.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- [Düzen kutuları: column, row, scroll](../../rehberler/arayuz/duzen-kutulari.md)
