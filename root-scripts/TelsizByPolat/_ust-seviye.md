# TelsizByPolat.js — üst seviye kod

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// ==========================================
// Numara Tabanlı GUI Mesajlaşma (v4 - Kaydırma Çubuklu Sohbet)
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// KURULUM: Bir item'e / tuşa / komuta bağlayın, fonksiyon adı "main".
// (GUI içindeki tüm tıklamaları aynı dosyadaki "handler" işler.)
//
// ÖZELLİKLER:
// - Uzun mesajlar (500 karaktere kadar), kutuda alt satıra sarılır.
// - Sohbet kutusu kaydırılabilir: sağ kenardaki çubuk ya da fare tekerleği ile
//   eski mesajlara bakılır. En yeni mesaj en üstte durur (kutu her açıldığında
//   ve yeni mesaj geldiğinde en yeni mesaj hemen görünür).
// - GRUP: Ana ekranın solüstünde "Grup Oluştur" (numaraları tek tek
//   Onayla'yla ekle, sonra "Grubu Oluştur"). Grup üyelerinin ana ekranında
//   sağüstte "Grup Gir" çıkar. Birden fazla grup varsa "Grup 1", "Grup 2"...
//   butonlarıyla geçiş yapılır. Grubu kuran kişinin grup ekranında "Yönet"
//   butonu vardır: üye ekle (numarayla) / üye at.
// - NUMARA GİZLEME: Ana ekranın altında "Numaramı Gizle / Göster". Gizliyken
//   mesajlarda ve sohbet başlığında numaranın yerine "Gizli" yazar.
// - SOHBETLERİM: Sana yazan biri numarasını gizlese de cevap verebilmen için
//   ana ekranda sohbet listesi (numarası gizliyse "Gizli" görünür).
//
// Üyelik ve mesaj kayıtları oyuncu ADIYLA tutulur (numara değişse de bozulmaz),
// numaralar sadece ekranda gösterilir. Her şey sunucu state'lerinde saklanır.
var YASAKLI_NUMARALAR = ["3131", "6969", "6900", "6996", "1488"]; // istediğinizi ekleyin
var MAKS_MESAJ_UZUNLUK = 500;    // tek mesajın en fazla karakteri
```
