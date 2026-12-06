# Rehber: Dönen resim: havada görsel gösterme

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](donen-resim.md)

İki dönüşü ayırmak önemli: `displayMorph`'un yaw değeri levhayı dikey eksende çevirir (oyuncuya dönük tutar), `Pose.R`'nin üçüncü değeri levhayı kendi düzleminde döndürür (çark gibi). `portalyeni.js` ikisini birlikte kullanır.

Dikkat edilecekler:

- Her karede yeni morph üretilir; `KARE` 2'nin altına inerse ve çok sayıda resim varsa ağ yükü artar. 4 tick çoğu efekt için yeterince akıcıdır.
- İnternet adresindeki görseli her oyuncunun istemcisi kendisi indirir. Adres kapanırsa resim görünmez; kalıcı işler için görseli sunucunun doku paketine ya da Blockbuster modelleri klasörüne koy.
- Levhayı yatırmak ya da eğmek için `displayMorph`'un pitch değerini kullan; `portalyeni.js` bunu `PITCH_FIX` ayarıyla yapar ve dönme eksenini (`roll`, `pitch`, `yaw`) seçilebilir bırakır.
- Bitiş koşulu koy (`bitis` tick'i ya da state bayrağı), yoksa resim sonsuza kadar döner, bkz. [aç/kapa](../zamanlama/ac-kapa.md).
- Arayüz içinde görsel göstermek ayrı bir konudur, bkz. [resim ve ikon](../grafik/resim-ve-ikon.md).

Kaynak scriptler: `portalyeni.js`, `portalgunportal.js`, `KaranlikPortalPolat.js`, `PortalOlusturPolat.js`, `PolatCiftPortal.js`
