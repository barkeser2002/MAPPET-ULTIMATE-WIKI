# Kopya kâğıdı: NBT

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](nbt-3.md)

| Etiket | Anlamı |
| --- | --- |
| `NoAI:1b`, `Silent:1b` | Kıpırdamaz, ses çıkarmaz |
| `NoGravity:1b`, `Invulnerable:1b`, `Glowing:1b` | Düşmez, hasar almaz, parlar |
| `CustomName:"Ad"`, `CustomNameVisible:1b` | Başının üstünde ad |
| `PersistenceRequired:1b` | Uzaklaşınca kaybolmaz |
| `Health:40.0f` | Can |
| `Tags:["zindan"]` | `/scoreboard players tag` etiketi; `@e[tag=zindan]` ile bulunur |

Hazır bir eşyanın NBT'sini kopyalamak elle yazmaktan güvenlidir; elindekini yazdırmak için: `p.send(p.getMainItem().serialize().stringify());`
