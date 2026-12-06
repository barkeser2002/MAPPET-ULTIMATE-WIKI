# Çalışma O4: Sohbet komutu: ev noktası

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ev-komutu-2.md)

**Düzey:** orta · **Süre:** 30 dk · **Önce oku:** [sohbet komutu](../../rehberler/sohbet-ve-komut/sohbet-komutu.md), [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md), [ışınlanma](../../rehberler/hareket/isinlanma.md)

## Görev

Sohbete yazılan üç komutu tanıyan bir script yaz:

- `!ev koy`: durduğun yeri ev noktası olarak kaydeder.
- `!ev`: ev noktasına ışınlar. Nokta yoksa ya da başka boyuttaysa nedenini söyler.
- `!ev sil`: kaydı siler.

Komutlar sohbette görünmesin; başka mesajlara dokunulmasın.

## İpuçları

- `player_chat` tetikleyicisi mesajı `c.getValue("message")` ile verir; `c.cancel()` mesajı sohbetten siler.
- Önce "bu benim komutum mu" diye bak, ancak ondan sonra iptal et. Yoksa herkesin her mesajını yutarsın.
- Konum üç sayı ve bir boyuttur. Dört ayrı state anahtarı yerine tek bir JSON dizgisi yaz.
