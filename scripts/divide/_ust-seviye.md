# divide.js — üst seviye kod

[← divide.js](index.md) · [← Master](../../wiki.md)

```javascript
// divide.js — Mappet 1.12.2
// "Vali" komutu: baktığın oyuncuya, SADECE onun göreceği mavi bir sohbet mesajı yollar.
//
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/divide.js
//
// Kullanım (iki yol):
//   1) Doğrudan komut:  /mp script exec @s divide.js
//      (istersen isimle: hedefi ismen seçmek için 2. yolu kullan)
//   2) Sohbet tetikleyici: Mappet Ayarları > Global Triggers > Chat -> Script: divide.js
//      sonra sohbete:  !divide          -> baktığın oyuncuya
//                      !divide OyuncuAdi -> ismen belirttiğin oyuncuya
//
// NOT: 1.12.2'de Mappet kendi başına yeni bir "/divide" komutu KAYDEDEMEZ (mod gerekir).
//      Yukarıdaki iki yol bunun pratik karşılığıdır.

var CONFIG = {
    CHAT_KOMUT: "!divide",   // sohbet tetikleyicisinde kullanılacak kelime
    MENZIL: 64,              // baktığın oyuncuyu arama menzili (blok)
    KONI: 0.985,             // nişan toleransı (1.0 = tam merkez, 0.97 = daha affedici)
    YETKILILER: [],          // boş dizi = herkes kullanabilir. Örn: ["bariskeser", "Vali"]

    MSG_HEDEF:     "§bVali, gücünü veya istediğin bir şeyini yarıya indirdi!",
    MSG_GONDEREN:  "§a[+] Mesaj §f%s§a isimli oyuncunun ekranına başarıyla gönderildi.",
    MSG_HEDEF_YOK: "§cBaktığın tarafta bir oyuncu bulunamadı!",
    MSG_YETKI_YOK: "§cBu komutu kullanmak için yetkin yok!"
};



// İsme göre çevrimiçi oyuncu bul (sohbetten "!divide OyuncuAdi" geldiğinde)


// 1. yöntem: doğrudan nişan (blok arkasındaki oyuncuyu seçmez)


// 2. yöntem (yedek): bakış yönüne en yakın hizadaki oyuncuyu al
```
