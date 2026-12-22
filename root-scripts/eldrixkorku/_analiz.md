# eldrixkorku.js — analiz

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Tek tek efekt seçilebilir ya da hazır gösteriler ve zaman çizelgesi oynatılabilir. Skin kütüphanesi ve kayıtlı gösteriler sunucu state'inde saklanır. Etkiler gerçek dünyayı değiştirmez.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [durdur()](durdur.md): çalışan döngüleri, sesleri, iksir etkilerini, kilitleri ve sahte ekranları durdurur; önceden gönderilmiş sahte bloklar ve morphlar kendi süreleri dolunca kaybolur.
- [panelHandler()](panelHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [ekranHandler()](ekranHandler.md): hedefin ekranında açılan sahneleri işler.

## Ayarlar
Dosyada açıklamalı 32 ayar var; ilk 14 tanesi:
- `YETKILILER` (`["oyuncuadi"]`): Boş = scripti çalıştıran herkes kullanır. Örn: ["Oyuncu1", "Oyuncu2"]
- `DIL` (`"tr"`): Sahte sistem mesajlarının dili: "tr" veya "en"
- `YAKIN_MESAFE` (`20`): "Yakındakiler" hedefinin yarıçapı (blok)
- `BAKIS_MESAFESI` (`48`): "Baktığım kişi" için maksimum mesafe
- `MENZIL` (`64`): Sahte morphların görüneceği maksimum mesafe
- `MAKS_BLOK` (`160`): Tek bir sahte blok yapısındaki en fazla blok
- `YOKOL_MESAFE` (`15`): "Yaklaş-Yok Ol" hareketinde gölgenin hedeften uzaklığı (blok)
- `YOKOL_ADIM` (`3.5`): Hedef bu kadar yaklaşınca (≈3-4 adım) gölge yok olur
- `MAKS_ADET` (`12`): Tek seferde en fazla gölge sayısı
- `MAKS_KILIT_SN` (`120`): Kaçış kilidinin üst sınırı (saniye)
- `GLITCH_ARALIK` (`5`): Glitch karesi aralığı (tick). Büyütürsen daha yavaş/yumuşak olur
- `VARSAYILAN_MODEL` (`"blockbuster.fred"`): Oyuncu görünümlü morphlar için model
- `S` (`"§"`): bölüm işareti (kodlama sorunu olmasın diye)
