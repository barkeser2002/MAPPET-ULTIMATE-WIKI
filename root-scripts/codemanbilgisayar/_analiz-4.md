# codemanbilgisayar.js — analiz

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](_analiz-3.md) · [sonraki](_analiz-5.md)

## Uygulamalar
- Posta: klasörler (gelen, yıldızlı, taslak, giden, arşiv, çöp), rehber, alıcı önerisi ([isimOner()](isimOner.md)), dosya eki ve eşya kargosu ([kargoVer()](kargoVer.md)). Çevrimdışı oyuncuya da posta bırakılır.
- Dosyalar: klasör ağacı, metin dosyası düzenleme ([dosyalarAl()](dosyalarAl.md), [dosyaCocuklar()](dosyaCocuklar.md), [dosyaSilRek()](dosyaSilRek.md)).
- Çizim ve Galeri: fırça, çizgi, kutu, doldurma ([fircaBas()](fircaBas.md), [doldurBas()](doldurBas.md)), geri alma ([undoPush()](undoPush.md)). Tuval ayrı katmandadır; boyarken yalnızca o katman gider.
- Haberler: kategoriler, okunmamış sayacı, yetkililer için yazma ([haberYayinla()](haberYayinla.md)).
- Hesap ([hesapla()](hesapla.md)) ve Mayın ([mayinYeni()](mayinYeni.md), [mayinAc()](mayinAc.md)).

## Üst katmanlar
Başlat menüsü ([cizBaslat()](cizBaslat.md)), bildirim merkezi ([cizBildirimMerkezi()](cizBildirimMerkezi.md)), sağ tık menüsü ([cizMenu()](cizMenu.md)), onay ve giriş pencereleri ([modalAc()](modalAc.md), [cizModal()](cizModal.md), [modalUygula()](modalUygula.md)), kendiliğinden kaybolan bildirim ([toast()](toast.md), [toastPlanla()](toastPlanla.md)). Saat [saatDongu()](saatDongu.md) ile güncellenir.

## Dikkat
- Script ayarında "Unique" açık olmalı; kapalıyken her tıklamada 4660 satır yeniden derlenir.
- Posta gönderimi sınırlıdır ([hizSiniri()](hizSiniri.md)): iki gönderim arası 3 saniye, dakikada en çok 8.
- Ekran ölçüsü ilk tıklamada ölçülür ve pencere ona göre boyutlanır ([panelBoyut()](panelBoyut.md), [yerlesim()](yerlesim.md)).
- Dosya ES5'tir: `let`, `const`, ok işlevi ve şablon metni yoktur.
