# Sürüm notları: 1.3.41

[← Yeni sürüm başvurusu](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](surum-notlari-2.md)

Mappet 1.3.38 ile 1.3.41 arasında değişenler, 26 Aralık 2026.

**Yalnızca yeni sürümde.** Buradakilerin hepsi için Mappet 1.3.41 ve üstü gerekir.

## Yeni

- **Sinema odaları:** sabit salonların yerine oyuncular kendi odasını açar. Adını, kişi sayısını ve kimlerin gireceğini odayı açan seçer: [sinema odası aç](../rehberler/video/sinema.md).
- **Aile koruması:** sinemada yetkililer dahil herkes yalnız bilinen video sitelerini ve kurucuların eklediklerini açabilir, 18+ işaretli videolar oynamaz. Bütün odalarda açık gelir, yalnız kurucular değiştirir: [aile koruması](../rehberler/video/aile-korumasi.md).

## Değişen

- **Video ekranı bloğu** yalnız kuruculara açıktır. Başkasının envanterindeki blok silinir, dünyaya önceden konmuş ekranlar durur: [bloğu kim kullanabilir](../rehberler/video/video-ekrani-ve-sinema-2.md).
- `cinema.any_host` ve `cinema.extra_hosts` ayarları yalnız aile koruması kapalı odalarda geçerlidir. Koruma açıkken de açılsın istediğin siteleri korumanın kendi listesine ekle: [ayarlar](../rehberler/video/video-ekrani-ve-sinema-3.md).
- Sinemada kurucular dahil kimse blok koyamaz ve kıramaz. 1.3.38'deki salonlara eklediğin bloklar yeni salonlara taşınmaz.
- Kilitli bir script silinse de adı kilitli kalır. Geçmişini yalnız kilidin sahibi görür ve geri alabilir: [script kilidi](paket-guvenlik/script-kilidi.md).
- Lisans servisi kısa süre kapalı kalsa da sunucu açılır. Süresi: [lisans](paket-guvenlik/lisans-3.md).
