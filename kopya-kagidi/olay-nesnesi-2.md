# Kopya kâğıdı: Olay nesnesi (c)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](olay-nesnesi.md)

## Kim subject, kim object

| Nereden çalıştı | Subject | Object |
| --- | --- | --- |
| Scriptli eşya (sağ tık, tutma), tuş | Kullanan oyuncu | Yok; varlığa tıklamada tıklanan |
| Scriptli eşyayla vuruş | Vurulan | Vuran |
| `/mp script exec @s ad` | Komutun hedefi | Yok |
| `player_chat` | Yazan oyuncu | Yok |
| `entity_damaged` | Hasar alan | Saldıran (varsa) |
| `entity_death` | Ölen | Öldüren (varsa) |
| `player_entity_interact` | Tıklayan oyuncu | Tıklanan varlık |
| NPC'ye tıklama (NPC tetikleyicisi) | NPC | Oyuncu |
| `server_tick`, `server_load` | Yok | Yok |
| Zamanlanan çağrı | Zamanlandığı andaki subject | Zamanlandığı andaki object |

Tetikleyicilerin gönderdiği değerler: [sunucu tetikleyicileri](../rehberler/temeller/tetikleyiciler.md), [eşya tetikleyicileri](../rehberler/esya-tetikleyici/tetikleyici-degerleri.md).

## Her fonksiyonun ilk satırları

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var dunya = c.getWorld();

    // ... asıl iş
}
```

Subject denetimi atlanırsa ne olduğu: [hata avı H2](../calismalar/hata-avi/ozne-yok.md). Subject'in kurban olduğu durum: [hata avı H13](../calismalar/hata-avi/kurban-ozne.md).
