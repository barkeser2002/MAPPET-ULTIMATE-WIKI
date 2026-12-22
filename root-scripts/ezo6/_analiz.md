# ezo6.js — analiz

[← ezo6.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Vuruşun sağdan, soldan ya da arkadan geldiği hesaplanır. Yandan ve önden vuran kişi 1 blok yakına kilitlenir, kolu tutulur ve savrulur; arkadan vuran animasyonsuz itilir.

## Giriş noktaları
- [main()](main.md): hasar alma tetikleyicisi.
- [saldirganBul()](saldirganBul.md): olaydaki saldırganı bulur.

## Ayarlar
- `CONFIG.yakinaMesafe` (`1.0`): saldırganın senin kaç blok yakınına çekilip kitleneceği
- `CONFIG.firlatmaGucu` (`2.75`): geriye fırlatma yatay gücü
- `CONFIG.firlatmaYuk` (`0.75`): fırlatmada hafif yukarı ivme
- `CONFIG.arkaItmeGucu` (`1.9`): arkadan vuruşta normal geriye püskürtme gücü
- `CONFIG.arkaItmeYuk` (`0.35`): arkadan vuruşta hafif yukarı ivme
- `CONFIG.tutmaSure` (`10`): elini havada tutup senin kolunun uzanma süresi (orta hız, tick)
- `CONFIG.firlatmaSure` (`6`): kolunu tutup geriye fırlatma süresi (biraz hızlı, tick)

## Dikkat
- Hasar olayına bağlanmalıdır; tuşa bağlanınca saldırgan bulunamaz.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Hasarı yakalama ve engelleme](../../rehberler/hasar/hasari-yakalama.md)
- [Yön hesapları: yaw, pitch ve vektörler](../../rehberler/hedefleme/yon-hesaplama.md)
- [Dondurma: konum ve bakış kilidi](../../rehberler/hareket/dondurma.md)
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)
