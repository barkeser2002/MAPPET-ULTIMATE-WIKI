# ResettingEllemeyinBozulur.js — üst seviye kod

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================
//  MORPH KAYIT VE TAKİP - Script 1/2 (Mappet 1.12.2)  [v4 - GLOBAL + SADECE SAHIBI]
//  Giriş fonksiyonu: main
//
//  * SADECE SAHIP ("OyuncuAdi") açıp kapatabilir. Başkası scripti çalıştırırsa HİÇBİR ŞEY olmaz:
//    ne kayıt değişir, ne mesaj gider (script var mı yok mu anlamaz).
//  * Scripti SADECE OyuncuAdi bir kez çalıştırır -> kayıt BAŞLAR ve ARTIK ASLA KAPANMAZ (kapatma yok).
//    Tekrar çalıştırmak hiçbir şey yapmaz. Sunucu kapanıp açılsa bile kayıt KENDİLİĞİNDEN yeniden başlar:
//    bunun için Mappet editöründe (Ayarlar > Global tetikleyiciler / Event triggers) şunları bağla:
//      - "Server Load"  (varsa) -> bu script, fonksiyon: sunucuAcildi
//      - "Player Login"         -> bu script, fonksiyon: oyuncuGirdi   (yedek: ilk giren oyuncuyla kayıt yeniden başlar)
//  * Kayıt SUNUCU GENELİNDE çalışır: tüm oyuncuların morph değişimleri kaydedilir (menzil yok).
//    Scripti açan oyundan çıksa bile kayıt devam eder.
//  * Kapatınca herkesin morph state'leri (mh_*) silinir.
//  * Ayrıca her SILME_DAKIKA (25) dakikada bir tüm geçmişler kendiliğinden silinir, kayıt sıfırdan sürer.
//  * Oyundan çıkıp sonradan giren oyuncunun eski state'i de bir sonraki silmede/başlatmada temizlenir.
//  * Geçmiş her oyuncunun kendi state'inde (mh_*) tutulur; "Morph Geri Al" (Script 2) bunları okur.
//
//  GÜVENLİK: Yetki isimle kontrol edilir. Sunucun "cracked/offline" ise biri sana benzer isimle
//  girebilir; bunu tamamen engellemek için SAHIP_UUID'yi doldur (aşağıda anlatıldı).
//
```
