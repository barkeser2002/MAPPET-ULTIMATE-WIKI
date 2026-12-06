# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/12 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  ATHENA OS 3  -  RP BILGISAYAR (Mappet 1.12.2 / Nashorn ES5)
// =====================================================================
//  KURULUM
//   1) Bu dosyayi Mappet'e "bilgisayar" adiyla kaydet.
//      Script ayarlarinda "Unique" kutusunu AC (her tiklamada scriptin
//      yeniden derlenmesini onler; en buyuk performans kazanci budur).
//   2) Bilgisayari acmak icin: item / blok / hotkey / komut tetikleyicisi
//      -> fonksiyon: main
//   3) Sunucu ayarlari (Server settings) tetikleyicileri:
//        player_login  -> giris   (rehbere kayit + okunmamis posta bildirimi)
//   4) Yonetici komutlari (/mp script exec <oyuncu> bilgisayar <fn> <veri>):
//        haberEkle    {kategori:"Sehir",baslik:"...",detay:"..."}
//                     (eski bicim de calisir: {veri:"Sehir|Baslik|Detay"})
//        haberKategori {ekle:"Ekonomi"} | {sil:"Ekonomi"} | {} (liste)
//                     (kategoriler Haberler uygulamasindan da eklenip silinir;
//                      haberEkle'de yazilan yeni kategori otomatik eklenir)
//        yetkiliEkle  {ad:"OyuncuAdi"}  / yetkiliSil {ad:"OyuncuAdi"} / {} liste
//                     -> oyuncuya haber+kategori yetkisi (OP'ler otomatik degil)
//        postaDuyuru  {kimden:"Belediye",konu:"...",mesaj:"..."}
//                     -> rehberdeki herkese sistem postasi
//        postaSifirla {hedef:"OyuncuAdi"}  -> o oyuncunun posta kutusunu bosaltir
//
//  NOTLAR
//   - Tum kalici veri SUNUCU state'lerinde, oyuncu adina gore tutulur
//     (Mohist'te boyut degisiminde oyuncu state'leri kaybolabildigi icin).
//     v2'nin anahtarlari (pc_mail_, pc_files_, pc_gallery_, pc_ayar_ ...)
//     aynen okunur, eski veriler otomatik tasinir.
```
