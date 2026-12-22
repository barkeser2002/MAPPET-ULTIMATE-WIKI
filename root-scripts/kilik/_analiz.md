# kilik.js — analiz

[← kilik.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Morph değişimleri oyuncu state'inde geçmiş olarak, son morph ise sunucu genelinde tutulur. Menüde kişi seçilip "Dön" butonuna basınca o morph kullanana uygulanır.

## Giriş noktaları
- [main()](main.md): kişi seçme menüsünü açar.
- [oyuncuGirdi()](oyuncuGirdi.md): oyuncu girişi tetikleyicisi; kaydı başlatır.
- [oyuncuCikti()](oyuncuCikti.md): oyuncu çıkışı tetikleyicisi; kaydı durdurur.
- [mSecHandler()](mSecHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `KONTROL_TICK` (`4`): Kac tick'te bir kontrol (4 = saniyede 5)
- `MAKS_GECMIS` (`20`): Bir oyuncu icin tutulacak en fazla kayit
- `SILME_DAKIKA` (`60`): Her oyuncunun gecmisi bu kadar dakikada bir silinir (0 = kapali)
- `CIKINCA_TEMIZLE` (`true`): true: oyuncu cikinca gecmisi de silinir
- `MORPH_YOK` (`"__yok__"`): Script 2 ile AYNI olmali
- `SAYFA` (`4`): sayfa basina kisi (2 x 2)
- `SATIR_Y` (`[76, 180]`): iki satirin ust koordinatlari
- `SUTUN_X` (`[14, 154]`): iki sutunun sol koordinatlari

## Dikkat
- Aynı geçmişi [ResettingSword1](../ResettingSword1/index.md) geri sarabilir.

## İlgili rehberler
- [JSON ile yapılı veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Liste ve geçmiş tutma](../../rehberler/veri-saklama/liste-ve-gecmis.md)
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Başkasının morph'una dönüşme](../../rehberler/morph/baskasinin-morphu.md)
- [Morph geçmişi ve geri alma](../../rehberler/morph/morph-gecmisi.md)
- [Java.type: Java sınıfı kullanma](../../rehberler/java/java-type.md)
