# Örnek: Hoş geldin ve başlangıç paketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](hosgeldin-2.md)

## Nasıl çalışır

- İlk giriş `rp_ilk_giris` state'inden anlaşılır. Script açık bir sunucuya sonradan kurulursa eski oyuncular da bir kez "ilk kez katıldı" sayılır ve paketi alır.
- Başlık 40 tick (iki saniye) sonra gönderilir, çünkü ekran yüklenirken gelen başlık görünmeyebilir. Oyuncu o arada çıkmış olabileceği için `getPlayer(ad)` ile yeniden aranır.
- Minecraft'ın kendi "oyuna katıldı" satırı silinmez; bu scriptin duyurusu onun yanına eklenir.

## Geliştirme fikirleri

- Sunucu kurallarını yalnız ilk girişte açılan bir menüyle göster.
- Oyuncunun son çıkış zamanını state'e yaz, girişte "3 gündür yoktun" gibi bir satır ekle.

## İlgili sayfalar

- [Gecikmeli çalıştırma](../../rehberler/zamanlama/gecikmeli-calistirma.md)
- [Oyuncuya mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
- [Eşya oluşturma ve verme](../../rehberler/envanter/esya-olusturma.md)
- [Günlük ödül takvimi](gunluk-odul-takvimi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
