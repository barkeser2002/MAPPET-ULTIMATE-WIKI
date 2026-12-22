# Sözlük

[← Master](../wiki.md)

Parça 15/16 · [önceki](index-14.md) · [sonraki](index-16.md)

## U - V

- **UI bağlamı (UI context)**: açık menünün sunucudaki karşılığı: değerler, son dokunulan bileşen, kapanma bilgisi. `p.getUIContext()`. Bkz. [arayüz](../kopya-kagidi/arayuz.md).
- **Unique**: ayar dosyasındaki seçenek. Açıkken script bir kez yüklenir ve üst seviye değişkenleri çalıştırmalar arasında yaşar. Bkz. [ayar dosyası](../rehberler/temeller/ayar-dosyasi.md).
- **UUID**: her varlığın hiç değişmeyen, tekil kimliği. `String(e.getUniqueId())` ile alınır; ad değiştirebilen oyuncular için addan sağlamdır. Bkz. [isim, kimlik ve seçici](../rehberler/hedefleme/secici-ile-bulma.md).
- **Üst seviye değişken**: fonksiyonların dışında, dosyanın en üstünde tanımlanan `var`. Unique açıkken bütün oyuncular için ortaktır. Bkz. [hata avı H6](../calismalar/hata-avi/ortak-degisken.md).
- **Varlık (entity)**: dünyada yeri olan ve hareket edebilen her şey: oyuncu, NPC, yaratık, ok, yerdeki eşya. Can isteyen işten önce `e.isLivingBase()` sorulur. Bkz. [oyuncu ve varlık](../kopya-kagidi/oyuncu-ve-varlik.md).
- **Vektör**: `x`, `y`, `z` sayılarını birlikte tutan değer; bir yer ya da bir yön gösterir. `p.getPosition()` ve `p.getLook()` vektör verir. Bkz. [yön hesaplama](../rehberler/hedefleme/yon-hesaplama.md).
