# Kopya kâğıdı: Tetik adımları

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](tetik-adimlari-2.md) · [sonraki](tetik-adimlari-4.md)

- `take`, eşyası olmayan oyuncuda tetiği iptal eder: sonraki adımlar çalışmaz, iptal edilebilen olay (blok kırma gibi) da iptal olur.
- Eşya yalnız oyuncudan alınır, oyuncuya verilir. Hedef oyuncu değilse (`npc` gibi) `take` da `give` de tetiği iptal eder.
- Script, event ve diyalog önceden var olmalıdır. Fonksiyon adı denetlenmez.
- Bilinmeyen alan hata verir ve hata geçerli alanları sayar.

## Tetik metotları

`server.getSettings().getTrigger("player_login")` ile alınan [IMappetTrigger](../api/IMappetTrigger/index.md) üzerinde:

| Metot | Ne yapar |
| --- | --- |
| `keys()`, `has(key)`, `get(key)` | Scriptlerin eklediği adımlar. `get` NBT kopyası verir, yoksa `null` |
| `list()` | Paneldekiler dahil bütün adımları sırayla NBT olarak verir |
| `update(key, alanlar)` | Yalnız yazdığın alanları değiştirir; adım yoksa hata verir |
| `remove(key)` | Siler; adım yoksa `false` döner |
| `clear()` | O tetikte scriptlerin eklediği bütün adımları siler, kaç tane olduğunu verir |

| [Ayarların](../api/IMappetServerSettings/index.md) metodu | Ne yapar |
| --- | --- |
| `getTriggers()`, `hasTrigger(ad)` | Tetik adları; böyle bir tetik var mı |
| `getForgeTrigger(sınıf)`, `getForgeTriggers()` | Forge olayının tetiği; tetiği olan olaylar |
| `areForgeTriggersEnabled()` | `enable_forge_triggers` açık mı |
| `clear()` | **Bütün** tetiklerdeki script adımlarını siler |

Kısa yollar: `server.addServerSetting(tetik, {type, key, ...})`, `server.addForgeSetting(sınıf, {type, key, ...})`.
