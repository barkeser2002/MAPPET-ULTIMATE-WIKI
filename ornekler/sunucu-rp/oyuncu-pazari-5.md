# Örnek: Oyuncu pazarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](oyuncu-pazari-4.md)

## Ayarlar

- `EN_COK_ILAN`: bir oyuncunun aynı anda açık tutabileceği ilan sayısı.
- `EN_COK_TOPLAM`: pazardaki toplam ilan sınırı.
- `KOMISYON`: satıcıdan kesilen pay. 0.05 yüzde 5'tir.

## Nasıl çalışır

- Eşya `serialize().stringify()` ile metne çevrilir, `createItemNBT` ile geri kurulur.
- Menü açıkken liste değişebilir. Menüde görünen ilan numaraları ayrıca saklanır ve düğmeye basılınca sıra değil numara aranır. Böylece oyuncu başka bir ilanı yanlışlıkla almaz.
- `islem` ilanı önce listeden siler, sonra para ve eşyayı aktarır. Aynı ilan iki kişiye satılamaz.
- Satıcı yoksa para `rp_bekleyen.<uuid>` sunucu state'ine eklenir.

Eşya adı sunucunun dilinde yazılır. Bu yüzden özel adı olmayan eşyalar listede İngilizce görünebilir.

## Geliştirme fikirleri

- İlana bitiş tarihi koy, süresi dolan eşyayı sahibine geri ver.
- Arama kutusu ekle ve `satirlar` listesini ada göre süz.

## İlgili sayfalar

- [Eşya kaydetme ve geri yükleme](../../rehberler/envanter/esya-kaydetme.md)
- [JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Market menüsü](market-menusu.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
