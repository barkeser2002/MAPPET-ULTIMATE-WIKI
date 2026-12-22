# uzaytasi.js — analiz

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yetenekler enerji harcar ve bekleme süreleri vardır. Konum defterine yer kaydedilip geri dönülebilir. Portallar iki nokta arasında, boyutlar arasında da çalışır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [uzBlink()](uzBlink.md): bakılan noktaya atlar.
- [uzCek()](uzCek.md): bakılan varlığı önüne çeker.
- [uzYer()](uzYer.md): bakılan varlıkla yer değiştirir.
- [uzPortal()](uzPortal.md): varsayılan ayarda ilk çalıştırmada bakılan yeri 1. nokta olarak kaydeder, ikinci çalıştırmada bulunulan yerle arasında portal açar.
- [uzKuyu()](uzKuyu.md): çekim kuyusu açar.
- [uzKafes()](uzKafes.md): uzay kafesi kurar.
- [uzGeri()](uzGeri.md): önceki konuma döner.
- [uzAcil()](uzAcil.md): portal, kuyu ve kafesleri kapatır.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `AYAR.yetkililer` (`["oyuncuadi"]`): küçük harf nick; boş liste = paneli açan herkes kullanır
- `AYAR.enerjiYenilenme` (`3`): saniyede dolan enerji
- `AYAR.maxPortal` (`3`): oyuncu başına en fazla açık portal
- `AYAR.portalIzinSn` (`1.5`): aynı varlığın portaldan tekrar geçme bekleme süresi
- `AYAR.kafesMaxKisi` (`12`): kafes başına en fazla hapsedilen varlık
- `HEDEF_SN` (`2`): panelden başlatılan nişanlı yeteneklerde bekleme

## Dikkat
- `yetkililer` listesi boş bırakılırsa herkes kullanır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [Çekme ve kanca](../../rehberler/hareket/cekme-ve-kanca.md)
- [Java koleksiyonları: scriptler arası ortak tablo](../../rehberler/java/java-koleksiyonlari.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
