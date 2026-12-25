# Kopya kâğıdı: Tetik adımları

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](tetik-adimlari.md) · [sonraki](tetik-adimlari-3.md)

## Ortak alanlar

| Alan | Anlamı | Varsayılan |
| --- | --- | --- |
| `key` | Adımın tetik içindeki adı, en çok 100 karakter. Aynı `key` eskisinin yerine geçer | zorunlu |
| `frequency` | Kaç tetiklenmede bir çalışacağı, en az 1 | `1` |
| `temporary` | `true` ise sunucu kapanınca unutulur | `false` |

## Alanların değerleri

| Alan | Değerler | Varsayılan |
| --- | --- | --- |
| `function` | Fonksiyon adı. Anahtarı tırnakla yaz: `"function": "giris"` | `main` |
| `data` | `{altin: 10}`. Değerler sayı, metin ya da doğru/yanlış | boş |
| Seste `target` | `global` (herkes), `player` (oyuncu) | `global` |
| `loop` | `true`, `false` | `false` |
| `value` | Sayı ya da metin. `mode: "remove"` ise gerekmez | zorunlu |
| State'te `mode` | `set` yazar, `add` sayı ekler, `remove` siler | `set` |
| State'te `target` | `global`, `subject`, `object`, `player`, `npc` ya da `@p[r=10]` gibi bir seçici | `global` |
| `item` | `"minecraft:diamond"`, `mappet.createItem(...)` sonucu ya da NBT | zorunlu |
| `count` | 1 ile 64 arası | eşyanın sayısı |
| Eşyada `mode` | `take` alır, `give` verir | `take` |
| `ignoreNbt` | `true` ise eşya alınırken NBT'ye bakılmaz | `true` |
| `morph` | `mappet.createMorph(...)` sonucu ya da NBT'si | zorunlu |
| Eşya ve morph'ta `target` | `subject`, `object`, `player`, `npc`, `@seçici`; `global` olmaz | `subject` |
