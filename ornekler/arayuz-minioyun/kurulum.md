# Arayüz ve mini oyun örneklerini kurma

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kurulum-2.md)

Bütün örnekler aynı yolla kurulur. Her dosya kendi başına çalışır, başka script istemez.

## 1. Dosyayı koy

- Mappet panelinde yeni bir script aç, örnek sayfasındaki tam dosyayı yapıştır. Ad olarak dosya adını kullanabilirsin: `yilan`.
- Ya da `.js` dosyasını dünya klasöründeki `mappet/scripts/` içine koy. Dosyayı UTF-8 kaydet, yoksa `§` ve Türkçe harfler bozulur.

## 2. Dene

`/mp script exec @s yilan` yaz; bu `main` fonksiyonunu çalıştırır. Başka fonksiyon için adını ekle: `/mp script exec @s pusula isaretle`. Hata varsa satır numarasıyla sohbete yazılır.

## 3. Bağla

- **Tuş:** Mappet panelinde tuş tetikleyicisi ekle, scripti ve fonksiyonu seç.
- **NPC:** NPC'nin tıklama tetikleyicisine script bloğu ekle. NPC'de çalışan örnekler oyuncuyu `c.getPlayer()` ile bulur, çünkü orada subject NPC'dir.
- **Sunucu tetikleyicileri** (`player_login`, `player_chat`, `entity_attacked`): panelde sunucu ayarlarında durur, bkz. [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md).
- Fonksiyon adı boş bırakılırsa `main` çalışır.

## Bilmen gerekenler

- `YETKILILER` listelerine oyuncu adlarını **küçük harfle** yaz. Örnekteki `yetkili1` bir yer tutucudur.
- Arena oyunlarındaki koordinatlar örnektir; kendi arenana göre değiştirmeden başlatma.
- Bir oyuncu aynı anda tek menü görür. Yeni menü eskisini kapatır.
- Zamanlayıcılar sunucu kapanınca silinir. `giris` fonksiyonu olan örneklerde onu `player_login` tetikleyicisine ekle.
