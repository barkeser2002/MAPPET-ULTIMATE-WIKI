# Kod okuma K5: Ölüm hapsi (codemandeath.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](olum-hapsi-2.md) · [sonraki](olum-hapsi-4.md)

7. Hapisten çıkan oyuncu öldüğü yere döner. Lavda, boşlukta ya da duvar içinde ölen oyuncu oraya dönerse hemen yeniden ölür ve yeniden hapse girer. Bu ölüm türlerinde dönüş noktası olarak ölüm yeri değil, yeniden doğduğu nokta kullanılır.
8. Verinin oyuncu state'inden sunucu state'ine taşınması. Başlıktaki nota göre bu sunucuda oyuncu state'i ölümde kaybolabiliyordu. Yeni kayıtlar `anahtar_kimlik` biçiminde sunucu state'ine gider; eski kayıtlar yalnızca okunur. [İ6](../ileri/veri-gocu.md)'daki tembel göçün aynısı: oku, ilk yazışta yeni yere geç.
9. Burada tek bir hatanın bedeli çok ağır: döngü ölürse oyuncu 1000 blok yukarıda, kör ve çıkışsız kalır. Her çağrıyı ayrı sarmak, biri başarısız olsa da ötekilerin ve yeniden zamanlamanın çalışmasını garanti eder. Bedeli sessizliktir: bir yöntem adı yanlış yazılsa kimse fark etmez. Genel kural tersidir: hatayı yakala ama kayda geçir, bkz. [hata yakalama](../../rehberler/temeller/hata-yakalama.md).

## Bu scriptten alınacaklar

- Süreyi "bitiş anı" olarak saklamak kolaydır ama oyuncu çevrimdışıyken de akar. "Kalan süre" çevrimdışıyken durur. Hangisinin istendiğine baştan karar ver.
- Sık değişen veri bellekte, seyrek aralıklarla ve çıkışta state'e.
- Düzeltme "her tick zorla" yerine "sapma varsa düzelt" olmalı.
- Bir özelliğin giriş, çıkış, ölüm ve yeniden başlatma durumlarının her biri ayrı düşünülmeli; başlıktaki düzeltmelerin hepsi bu dört andan birine ait.
