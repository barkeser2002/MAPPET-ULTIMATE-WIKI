# amasyalimentalhistory.js — üst seviye kod

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   MENTAL HISTORY  -  Hafıza Makinesi  (Mappet Script)  v2.0
//
//   Askerlerin yaptığı makineye bağlanan kişinin o ana kadarki TÜM hayatı
//   ekrandan film gibi izlenir ve tüm geçmişi öğrenilir.
//
//   v2.0 YENİLİKLER: sadece OyuncuAdi kullanır • anahtar kelime ARAMA • tarama DERİNLİĞİ •
//   denek DİRENCİ • SİNEMATİK mod • kimlik dosyası ARŞİVİ • HAFIZA MÜDAHALESİ (bastır / yerleştir) •
//   ANALİZ (aktivite grafiği, en çok gidilen yerler, en çok söylenen kelimeler).
//
//   NASIL ÇALIŞIR?
//   --------------
//   * Sistem, oyuncuların hayatını sürekli KAYDEDER: ilk adım, girişler/çıkışlar,
//     gittiği yerler, ölümler, öldürdükleri, söyledikleri, aldığı cezalar...
//     (Athena RP sistemi kuruluysa sicil / RP kayıtları ve Mappet görevleri de filme eklenir.)
//   * Oyuncular ayrıca KARAKTER ANI DEFTERİ'ne çocukluk, geçmiş, sırlar gibi anılarını
//     yazar. Her anının gizlilik seviyesi vardır (1 Sıradan, 2 Gizli, 3 Çok Gizli).
//   * Operatör (makineyi kullanan yetkili) bir DENEĞİ makineye bağlar. Tarama bitene kadar
//     denek hareketsiz kalır. Sonra operatör ekranda hayatı sahne sahne izler.
//   * Makine SEVİYESİ ne kadar yüksekse o kadar gizli anıya ulaşır. Güçlü efsanelerin
//     ZİHİN KALKANI vardır: kalkan kadar seviye şifreli kalır.
//
//   KURULUM (Mappet > Ayarlar > Tetikleyiciler / eşya-tuş bağlantıları)
//   -------------------------------------------------------------------
//   main      -> Hafıza Makinesi panelini açar (operatörler)  (eşya / komut / tuş)
```
