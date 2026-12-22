# ezo_kiskac.js — üst seviye kod

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  YEŞİL KISKAÇ — ENERJİ ELİ (Mappet 1.12.2)
// =====================================================================
//  KULLANIM : Bir canlıya (oyuncuya) bak ve main fonksiyonunu çalıştır
//             (item / tuş / komut tetikleyicisi).
//  AKIŞ     : 1) Sağ kolun kalkıp hedefe uzanır, avucunda yeşil enerji toplanır
//             2) Elinden hedefin gövdesine yavaşça yeşil reddust akar
//             3) Gövde kavranır (kilitlenir, parmak halkası daralır)
//             4) Yeşil enerji ayaktan başa doğru yavaşça vücudu kaplar
//             5) Enerji içeri çöker, bir anda PATLAMA: bloklar etrafa dağılır
//             6) Hedef serbest kalır, kırılan bloklar geri gelir
//  PARTICLE : Sadece yeşil reddust.  POZ: morph'unun CustomPose uzuvları.
// =====================================================================
var CONFIG = {
    sahip:          "OyuncuAdi",   // boş "" bırakırsan herkes kullanabilir
    menzil:         30,        // hedef arama menzili
    kopmaMesafesi:  48,        // hedef bu kadar uzaklaşırsa işlem iptal olur
    hasar:          20,        // patlamada verilen hasar (0 = hasarsız)
    geriItme:       1.2,       // patlamada dışa itme gücü
    patlamaYaricap: 4.5,       // hasar / itme alanı
    kirmaYaricap:   2.6,       // kırılan blok alanı (restoreTick sonra geri gelir)
    restoreTick:    100,       // bloklar kaç tick sonra geri gelsin (100 = 5 sn)
    enkaz:          28,        // etrafa saçılan blok sayısı
    vanillaPatlama: false,     // true: ek olarak vanilla patlama parçacığı çıkar
```
