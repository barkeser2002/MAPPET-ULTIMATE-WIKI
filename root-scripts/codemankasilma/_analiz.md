# codemankasilma.js — analiz

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
"Kadim Cevher Ocağı": oyuncuya 5 dakikada bir kaynak paketi (odun, taş, kömür, demir, elmas; her birinden 10) veren menü. Bekleme süresi menü açıkken saniye saniye geri sayar.

## Giriş noktaları
- [main()](main.md): menüyü açar.
- [kaynakHandler()](kaynakHandler.md): "al" ve kapat butonlarını işler.

## Ayarlar: `KAYNAK_CFG`
- `beklemeSaniye` (300): iki paket arasındaki süre.
- `paketler`: `{ etiket, id, adet, meta, renk }` listesi; verilecek eşyalar ve panelde görünen renkleri.
- `stateAnahtar`: son alım zamanının (saniye) tutulduğu anahtar.
- `TEMA`, `W`, `H` (400x232): renkler ve panel ölçüsü.

## Nasıl çalışır
1. [kaynakMenusuAc()](kaynakMenusuAc.md) paneli iki katman olarak kurar: [cizArka()](cizArka.md) hiç değişmeyen zemini, [cizDinamik()](cizDinamik.md) süre ve durum yazısını çizer.
2. Tıklamada [kalanSn()](kalanSn.md) kalan süreyi hesaplar. Süre dolmadıysa yalnızca durum yazısı değişir.
3. Süre dolduysa her paket `mappet.createItem(id, adet, meta)` ile üretilir ve `p.giveItem(it, false, true)` ile verilir; envanterde yer yoksa eşya yere düşer ([yerVar()](yerVar.md) bunu sayar).
4. Alım zamanı sunucu state'ine yazılır ([sureAnahtar()](sureAnahtar.md)); eski sürümün oyuncu state'indeki kaydı da okunur.
5. [geriSayimBaslat()](geriSayimBaslat.md) 20 tick'te bir [guncelle()](guncelle.md) çağırıp yalnızca dinamik katmanı yeniden gönderir. Menü kapanınca ya da süre bitince döngü durur.

## Dikkat
- Durum yazısı state'e değil bellekteki `DURUM` tablosuna yazılır; her tıklamada `state_changed` tetiklenmez.
- `SAYAC[oyuncu]` döngü kimliğini tutar: menü yeniden açılırsa eski geri sayım kendini bırakır.
- Zamanlanmış işlevde arayüz değişikliği kendiliğinden gitmez; döngü bu yüzden `uc.sendToPlayer()` çağırır.
