# codemanemote.js — analiz

[← codemanemote.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Küçük bir emote menüsü açar. Her buton bir Mappet olayını tetikler; animasyonun kendisi o olayda tanımlıdır, script yalnızca menüdür.

## Giriş noktaları
- [main()](main.md): menüyü açar. Eşya, tuş ya da komut tetikleyicisine bağlanır.
- [handler()](handler.md): buton tıklamalarını işler.

## Ayarlar
- `EMOTELAR`: `{ ad, olay }` listesi. `ad` butonda görünen yazı, `olay` tetiklenecek Mappet olayının adı. `olay` boşsa buton soluk çizilir ve tıklanınca bir şey yapmaz.
- `W`, `BTN_W`, `BTN_H`, `ARA`, `UST`: panel ve buton ölçüleri. Panel yüksekliği emote sayısından hesaplanır, listeye satır eklemek yeterlidir.

## Nasıl çalışır
1. [main()](main.md) tek bir grafik katmanına gölge, geçişli zemin, çerçeve ve başlığı çizer.
2. Her emote için gerçek bir `ui.button` üretir; kimliği `em_0`, `em_1` diye sıra numarasıdır. Dolu butonlara `hover("pulse")` ve `click("pulse")` animasyonu verilir.
3. [konum()](konum.md) bileşeni ekranın ortasına göre yerleştirir: `rx(0.5, x - W / 2)`, `ry(0.5, y - H / 2)`.
4. [handler()](handler.md) son tıklanan kimliği `getLast()` ile okur, sıra numarasından emote'u bulur ve `mp event trigger <oyuncu> <olay>` komutunu çalıştırıp menüyü kapatır.

## Dikkat
- Olay adları Mappet'te tanımlı olmalıdır; tanımsız olay sessizce hiçbir şey yapmaz.
- Komut `c.executeCommand` ile sunucu yetkisiyle çalışır; olay adı listeden geldiği için oyuncu kendi metnini araya sokamaz.
