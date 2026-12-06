# Rehber: Tetikleyici blokları: komut, morph, olay, script

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](blok-turleri-2.md)

Bir tetikleyicinin içine birden çok blok eklenir; bloklar yukarıdan aşağı sırayla çalışır. Arşivdeki 20.278 bloğun türlere dağılımı:

| Tür | Sayı | Ne yapar |
|---|---|---|
| `command` | 12.304 | Sunucu komutu çalıştırır |
| `morph` | 5.014 | Hedefin morph'unu değiştirir |
| `event` | 1.786 | Mappet'in düğümlü olaylarından birini başlatır |
| `script` | 500 | Bir script dosyasını çalıştırır |
| `save_morph` | 472 | Morph'u değiştirirken eskisini saklar |
| `item` | 123 | Eşya verir ya da alır |
| `dialogue` | 63 | Diyalog açar |
| `sound` | 16 | Ses çalar |

Dolu tetikleyicilerin onda yedisinde tek blok var. İki bloklu 3.089 tetikleyicinin 2.167'si bir morph ve bir komuttan oluşur: kılık değiştir, sonra güç ver.

## Komut bloğu

Komut, tetikleyen varlığın yerinde ve sunucu yetkisiyle çalışır. Arşivde en çok geçen komutlar: `effect` (4.409), `mp` (3.829), `cast` (1.924), `playsound` (588), `tp` (438), `execute` (384).

- `@s` tetikleyen varlıktır (6.940 kez kullanılmış), `@p` en yakın oyuncudur (3.983). Sağ tık tetikleyicilerinde ikisi aynı kişiye çıkar; `AttackEntity` içinde ise `@s` vurulandır.
- Komut metninde `${subject_name}`, `${object_name}`, `${player_name}` ve tetikleyicinin gönderdiği değerler (`${x}`, `${y}`, `${z}`) yerine konur.
- Mappet'in kendi komutları da buradan çağrılır: `mp crafting open` (2.354), `mp hud close` (501), `mp npc summon` (302), `mp script exec` (230), `mp event trigger` (182), `mp hud setup` (140).
