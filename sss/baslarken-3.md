# SSS: Başlarken

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](baslarken-2.md) · [sonraki](baslarken-4.md)

## Tek oyunculu dünyada yazdığım script sunucuda çalışır mı?

Çalışır, ama önce şunları dene:

1. İkinci bir hesapla ya da arkadaşınla: iki kişi aynı anda kullanınca karışıyor mu ([hata avı H6](../calismalar/hata-avi/ortak-degisken.md))?
2. Yetkisiz oyuncuyla: komutlar yine çalışıyor mu ([script çalışmıyor](script-calismiyor.md))?
3. Oyuncu ortasında çıkarsa ne oluyor ([hata avı H9](../calismalar/hata-avi/bayat-oyuncu.md))?

Tek oyunculuda menü açılınca oyun durur, sunucuda durmaz; süreli menüler farklı davranır.

## Yanlış bir şey yazarsam dünyam bozulur mu?

Çoğu hata yalnızca o scripti durdurur, dünya etkilenmez. Zarar verebilen üç şey vardır: biteceği yeri olmayan döngü (sunucu donar), çok geniş alanda blok değiştirme ve bütün oyuncuların kaydına yazma. Denemelerini ayrı bir dünyada yap, asıl dünyanın kopyasını al ([yedek](dosya-yedek-yapay-zeka.md)).

## Hangi programla yazmalıyım?

Başlarken Mappet panelindeki düzenleyici yeter: kaydeder, çalıştırır, sağ tık menüsünden konum ve ses adı yapıştırır. Scriptler uzayınca bilgisayarındaki bir kod düzenleyicisi daha rahattır. O zaman dosyayı UTF-8 olarak kaydet (yoksa Türkçe harfler bozulur) ve değişikliği oyuna tanıt: [eski hali çalışıyor](script-calismiyor.md).

## Script yazmadan yapamaz mıyım?

Bir kısmını yaparsın. Diyalog, görev, HUD sahnesi, NPC ve basit olay zincirleri panelden kodsuz hazırlanır. Script; hesap yapmak, bir şeyi hatırlamak, hedef seçmek ve menüye tepki vermek gerektiğinde devreye girer. İkisi birlikte de çalışır: script paneldeki olayı başlatabilir ([olay tetikleme](../rehberler/sohbet-ve-komut/olay-tetikleme.md)).
