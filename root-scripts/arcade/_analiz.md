# arcade.js — analiz

[← arcade.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Her oyun kendi nesnesinde (`Breakout`, `Tetris`, `Game2048`, `Chess`) durur ve ortak bir döngüyle çalışır. Oyun kapatılınca duraklar, açılınca kaldığı yerden sürer. Satrançta bilgisayarın hamlesi ayrı bir zamanlanmış adımda hesaplanır.

## Giriş noktaları
- [main()](main.md): oyun salonu menüsünü açar.
- [breakout()](breakout.md): doğrudan Breakout açar.
- [tetris()](tetris.md): doğrudan Tetris açar.
- [oyun2048()](oyun2048.md): doğrudan 2048 açar.
- [satranc()](satranc.md): doğrudan satranç açar.
- [handler()](handler.md): tuş ve tıklamaları işler.
- [tick()](tick.md): gerçek zamanlı oyunların döngüsü.
- [chessAi()](chessAi.md): satrançta bilgisayarın hamlesini hesaplar.

## Dikkat
- Panelde `arcade` adıyla kayıtlı olmalıdır.
- Her oyunda M menüye döner, ESC kapatır.

## İlgili rehberler
- [Nashorn (ES5) kuralları](../../rehberler/temeller/nashorn-kurallari.md)
- [Çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Renk ve çizim yardımcıları](../../rehberler/grafik/renk-yardimcilari.md)
- [Tıklama alanı: ui.click](../../rehberler/grafik/tiklama-alani.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
- [Rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
- [Scriptten script çağırma ve veri aktarma](../../rehberler/sohbet-ve-komut/scriptten-script-cagirma.md)
- [Oyun iskeleti: durum, çizim, girdi](../../rehberler/oyunlar/oyun-iskeleti.md)
