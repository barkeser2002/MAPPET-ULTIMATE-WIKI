# sdaw.js — analiz

[← sdaw.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
`CFG.SKILLS` listesine öğe eklenince menü kendini günceller. Listeden yetenek seçilir, "Yeteneği Kullan" düğmesi `executeScript` ile ilgili scripti çalıştırır; bekleme süresi yoktur, yalnızca mana denetlenir. Menü açıkken saniyede 2 mana dolar.

## Giriş noktaları
- [main()](main.md): menüyü açar.
- [handleMenuEvent()](handleMenuEvent.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [startManaRegenLoop()](startManaRegenLoop.md): manayı dolduran zamanlayıcı.

## Dikkat
- Yetenek scriptleri dosyada yoktur; her biri için ayrı script oluşturmanız gerekir.
- Mana yenilemesi `java.util.Timer` kullanır; Java sınıfları kapalıysa mana dolmaz.

## İlgili rehberler
- [Script ayar dosyası (.js.json)](../../rehberler/temeller/ayar-dosyasi.md)
- [Açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Kapanışı yakalama ve menü ayarları](../../rehberler/arayuz/kapanis-ve-ayarlar.md)
- [Java Timer ile gerçek zamanlı döngü](../../rehberler/zamanlama/java-timer.md)
- [Java.type: Java sınıfı kullanma](../../rehberler/java/java-type.md)
