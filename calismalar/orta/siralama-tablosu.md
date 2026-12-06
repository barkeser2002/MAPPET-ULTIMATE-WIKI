# Çalışma O8: Sunucu sıralama tablosu

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](siralama-tablosu-2.md)

**Düzey:** orta · **Süre:** 35 dk · **Önce oku:** [rekor ve sayaç](../../rehberler/veri-saklama/rekor-ve-sayac.md), [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md), [liste ve geçmiş](../../rehberler/veri-saklama/liste-ve-gecmis.md)

## Görev

Bütün sunucunun paylaştığı bir "en iyi 10" tablosu yaz:

- `ekle(c, ad, skor)`: oyuncunun skoru eskisinden iyiyse işler ve oyuncunun sırasını döndürür (tabloya giremediyse 0).
- Eşit skorda önce yapan üstte dursun.
- Tablo 10 satırı geçmesin.
- `main` tabloyu sohbete yazsın ve bakan oyuncunun satırını yeşil göstersin.
- Kayıt bozuksa script çökmesin; boş tabloyla devam etsin.

## İpuçları

- Sunucu state'i: `c.getServer().getStates()`. Tek anahtarda tek JSON dizgisi tut.
- `sort` karşılaştırma fonksiyonu negatif dönerse ilk öğe öne geçer. İki ölçütü `||` ile zincirle.
- Diziyi kırpmanın en kısa yolu `tablo.length = 10` yazmaktır.
