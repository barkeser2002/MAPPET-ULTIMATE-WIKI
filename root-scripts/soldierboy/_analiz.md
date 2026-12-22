# soldierboy.js — analiz

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Şarj doldukça sayaç sesi hızlanır. Salınımda ışık parlaması, şok dalgası ve mantar bulutu oynar; canlılar savrulur, yanar ve zehirlenir. Güç silme, hedefin state'lerine `cv_yok` işareti koyarak yapılır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [sarj()](sarj.md): şarjı başlatır ya da durdurur.
- [patlama()](patlama.md): salınımı yapar; depo en az %20 dolu olmalıdır.
- [sbGiris()](sbGiris.md): oyuncu girişi tetikleyicisi.
- [sbCikis()](sbCikis.md): oyuncu çıkışı tetikleyicisi.
- [sbAcil()](sbAcil.md): süren patlamayı keser.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
Dosyada açıklamalı 19 ayar var; ilk 14 tanesi:
- `AYAR.sahipler` (`[]`): gucu kullanabilecekler (kucuk harf). Bos = esyaya sahip herkes. DOLDUR!
- `AYAR.yoneticiler` (`[]`): "Bilesik V geri ver" / super isaretleme yetkisi. Bos = sahipler
- `AYAR.korumali` (`[]`): patlamadan etkilenmeyecek oyuncular (kucuk harf)
- `AYAR.dongu` (`2`): dongu araligi (tick)
- `AYAR.sarjHizi` (`18`): saniyede dolan radyasyon (%)
- `AYAR.pasifSarj` (`0.5`): bosta saniyede dolan radyasyon (%) ...
- `AYAR.pasifTavan` (`40`): ... bu seviyeye kadar
- `AYAR.minPatlama` (`20`): en az bu kadar sarj gerekir (%)
- `AYAR.bekleMs` (`20000`): iki salinim arasi bekleme
- `AYAR.yaricap` (`[0, 18, 30, 48]`): guc seviyesi: taktik, standart, nukleer (blok)
- `AYAR.hasar` (`[0, 40, 80, 150]`): merkezdeki en yuksek hasar (HP), sarj oranina gore olceklenir
- `AYAR.yikimYukseklik` (`[0, 22, 32, 45]`): zeminden yukari silinen yukseklik
- `AYAR.yikimDerinlik` (`2`): zeminin altina silinen derinlik
- `AYAR.korumaBolgeleri` (`[]`): yikimdan korunan alanlar: [[x1, z1, x2, z2], ...]
