# Rehber: Gerçek zamanlı oyun döngüsü

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](gercek-zamanli-dongu-2.md)

Hız ile döngü aralığı ayrıdır. Döngü hep aynı aralıkla döner (girdiye tepki hızlı kalır); oyunun adımı kaç turda bir atacağı seviyeye bağlıdır:

```javascript
function adimAraligi(seviye)
{
    return Math.max(1, Math.round(10 * Math.pow(0.82, seviye - 1)));
}

// ilerlet içinde
s.say++;

if (s.say >= adimAraligi(s.lv)) { s.say = 0; birAdimAt(s, ev); }
```

Duraklatma ve devam: menü kapanınca oyun kendiliğinden duraklar (yukarıda). Oyuncu scripti yeniden çalıştırınca kayıtlı durum yüklenir, "devam" tuşu evreyi `play` yapar ve `donguyuSagla` döngüyü yeniden kurar.

Dikkat edilecekler:

- Hata durumunda döngü yeniden zamanlanmaz; böylece her turda aynı hata loga yağmaz. Oyuncu menüyü kapatıp açınca oyun kaldığı yerden sürer.
- Girdi işleyicisi ile döngü aynı durum nesnesini değiştirir. İkisi de "yükle, değiştir, kaydet" sırasını izlemeli; biri eski kopyayı tutup üstüne yazarsa diğerinin değişikliği kaybolur.
- Döngü aralığını 1 tick yapma. 2 tick çoğu oyun için yeterince akıcıdır ve yükü yarıya indirir.
- Zaman ölçümü için dünya saatini (`getTotalTime`) kullan; sunucu takıldığında oyun da onunla yavaşlar ve parça "ışınlanmaz".

Kaynak scriptler: `Tetris.js`, `atari.js`, `arcade.js`
