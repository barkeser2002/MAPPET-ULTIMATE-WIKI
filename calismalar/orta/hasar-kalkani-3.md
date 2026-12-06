# Çalışma O7: Şarjlı hasar kalkanı

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](hasar-kalkani-2.md)

## Neden böyle

- Denetimlerin sırası maliyete göre: önce "oyuncu mu", sonra tek bir state okuması. Kalkanı olmayan herkes (yani neredeyse her çağrı) burada çıkar.
- Süre için zamanlayıcı yok. Kalkan yeniden kurulursa eski zamanlayıcının yenisini kapatma sorunu hiç doğmaz ([O2](sureli-dondurma.md)'deki jeton derdi). Süresi dolan kayıt, ilk vuruşta temizlenir.
- `c.cancel()` hasarı tümüyle siler; vurulma animasyonu ve geri tepme de olmaz. Bu yüzden ses ve yazıyla işaret veriliyor.
- Biten kalkanın anahtarları `reset` ile siliniyor, 0 yazılmıyor. State'te ölü anahtar birikmez ve `has` doğru cevap verir.

## Bağlama

- `ac`: eşyanın sağ tık tetikleyicilerine script bloğu, fonksiyon adı `ac`, bkz. [scripti eşyaya bağlama](../../rehberler/esya-tetikleyici/scripti-baglama.md).
- `main`: sunucu ayarlarında `entity_damaged` tetikleyicisine script bloğu.

## Kendini sına

1. Emilen her vuruşun yüzde 30'unu saldırana yansıt. Kendi verdiğin hasar tetikleyiciyi yeniden çalıştırır; sonsuz döngüye girmemek için ne gerekir? Cevap [hasarı yakalama](../../rehberler/hasar/hasari-yakalama.md) tarifinde.
2. Kalkan açıkken oyuncunun çevresinde parçacık dönsün ve kalkan bitince dursun. Döngü kalkanın bittiğini nereden anlayacak?
3. `ac` için 30 saniyelik bekleme süresi ekle ([B4](../baslangic/bekleme-sureli-sifa.md)).
4. Kalkanı NPC'lere de ver. `getStates()` NPC'de çalışır mı, sıradan bir mobda ne döner? Bkz. [state temelleri](../../rehberler/veri-saklama/state-temelleri.md).

Kaynak scriptler: `darbeemilimi.js`
