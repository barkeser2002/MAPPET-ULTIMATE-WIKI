# YaziStiliByPolat.js — analiz

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Üç stil vardır: "303" mesajı 30 blok içindekilerin ekranına başlık olarak yazar, "Master" sade beyaz satır gönderir, "Normal" seçimi sıfırlar. Seçim oyuncunun state'inde saklanır.

## Giriş noktaları
- [main()](main.md): mesaj geldiyse stili uygular, yoksa seçim ekranını açar.
- [stilHandler()](stilHandler.md): seçim ekranını işler.

## Ayarlar
- `MENZIL` (`30`): Mesajin gorunecegi yaricap (blok)
- `DEBUG` (`false`): true: sohbete yazinca sana teshis mesaji gelir (sorun cozulunce false yap)
- `K_STIL` (`"yazi_stili"`): oyuncu state anahtari: "303" | "master" | (bos = normal)

## Dikkat
- Sohbet tetikleyicisine bağlanmalıdır. Sohbete `!stil` yazmak seçim ekranını açar.

## İlgili rehberler
- [Tetikleyiciler ve gönderdikleri değerler](../../rehberler/temeller/tetikleyiciler.md)
- [Hata yakalama ve log](../../rehberler/temeller/hata-yakalama.md)
- [Yarıçap taraması: çevredeki varlıklar](../../rehberler/hedefleme/yaricap-taramasi.md)
- [Sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)
- [Sohbeti değiştirme: yakın sohbet, stil, dinleme](../../rehberler/sohbet-ve-komut/sohbeti-degistirme.md)
- [Komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md)
