# Kopya kâğıdı: Sunucu tetikleyicileri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](tetikleyiciler.md) · [sonraki](tetikleyiciler-3.md)

| Tetikleyici | Object ve değerler | İptal | Ne zaman |
| --- | --- | --- | --- |
| `player_chat` | `message` | evet | Sohbete yazınca; `/` ile başlayan komutta çalışmaz |
| `player_login` | yok | hayır | Sunucuya girince |
| `player_logout` | yok | hayır | Çıkarken |
| `player_death` | object öldüren | evet | Ölünce; iptal edersen can da ver |
| `player_respawn` | yok | hayır | Yeniden doğunca |
| `player_item_interact` | `x`, `y`, `z`, `hand` | evet | Elde eşyayla havaya sağ tık |
| `player_entity_interact` | object tıklanan; `hand` | evet | Varlığa sağ tık |
| `player_entity_leash` | object tasma takılan; `hand` | evet | Tasma takınca |
| `player_item_pickup` | `item`, `entityItem` | evet | Yerden eşya alınca |
| `player_item_toss` | `entityItem` | evet | Eşya atınca |
| `player_lmb`, `player_rmb` | yok | hayır | Boşluğa sol, boş elle sağ tık |
| `player_open_container`, `player_close_container` | `inventory`, blok ise `x`, `y`, `z` | hayır | Sandık, fırın gibi bir kap açılınca, kapanınca |
| `player_journal` | yok | evet | Günlük tuşuna basınca; iptal edip kendi menünü aç |

- `player_item_toss` iptal edilince eşya envantere dönmez, yok olur. Atmayı engellemek istiyorsan iptal ettikten sonra `p.giveItem(c.getValue("entityItem").getItem())` ile geri ver.
- Kap tetikleyicileri her kurulumda çalışmayabilir; üstüne iş kurmadan önce kendi sunucunda bir kez dene.
