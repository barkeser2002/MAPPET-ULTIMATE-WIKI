# sez.js — üst seviye kod

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  CODE-MAN RP — SEZON FİNALİ: "KÜLLERİN ARASINDAN"  (Mappet 1.12.2)
// =====================================================================
//  Menü YOK. Karakter oluşturma YOK. Sadece sezon finali sinematiği.
//
//  TETİKLEYİCİLER (Mappet'te script fonksiyonu olarak bağla):
//   main     -> FİNALİ SUNUCUDAKİ HERKESE AYNI ANDA BAŞLATIR
//               (OyuncuAdi hariç: CONFIG.muaf listesindekiler izlemez)
//               "/mp script exec @a finale main" gibi herkese çalıştırsan
//               da, tek bir sefer çalışır; kilit sayesinde çift başlamaz.
//   herkes   -> main ile aynı (okunaklı bir takma ad)
//   deneme   -> Sadece çalıştıran kişide oynatır (OyuncuAdi dahil, test için)
//   iptal    -> Finali anında durdurur, herkesi eski yerine geri koyar
//   sifirla  -> Takılı kalmış finali kilidini temizler
//
//  HİKAYE: Aşağıdaki "HİKAYE" bölümlerinde tüm tellraw metinleri var,
//  istediğin satırı değiştirebilirsin.
// =====================================================================
var CONFIG = {
    muaf:         ["OyuncuAdi"],     // Bu oyuncularda ASLA çalışmaz (izlemezler)
    doomOyuncu:   "OyuncuAdi",       // God Emperor Doom'u canlandıran oyuncu
    merkez:       null,          // Örn: {x:0,y:70,z:0}. null = Doom'un / çalıştıranın konumu
    sahneYuk:     90,            // Evrenin ortasının zeminden yüksekliği
    cubuk:        64,            // Sinematik siyah bant kalınlığı
    muzik:        "minecraft:record.ward",
    muzikSes:     3.0,
    muzikHiz:     0.5,
    morphOlcek:   64,            // Oyuncu bedenleri (displayMorph ölçeği)
```
