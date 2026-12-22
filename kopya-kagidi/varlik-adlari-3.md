# Kopya kâğıdı: Varlık adları (1.12.2)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](varlik-adlari-2.md)

| Varlık | NBT | Sonuç |
| --- | --- | --- |
| hepsi | `{NoGravity:1b,Silent:1b,Tags:["sahne"]}` | Düşmez, ses çıkarmaz, `@e[tag=sahne]` ile seçilir |
| canlılar | `{NoAI:1b,Invulnerable:1b}` | Kıpırdamaz, hasar almaz |
| `zombie` | `{IsBaby:1b}` | Bebek zombi |
| `slime`, `magma_cube` | `{Size:3}` | Büyüklük; 0 en küçük |
| `creeper` | `{powered:1b,Fuse:10s,ExplosionRadius:5b}` | Yüklü, yarım saniyede, daha geniş patlar |
| `tnt` | `{Fuse:80s}` | 4 saniyelik fitil |
| `xp_orb` | `{Value:50s}` | 50 deneyim puanı |
| `falling_block` | `{Block:"minecraft:stone",Time:1,DropItem:0b}` | Düşen taş; `Time` olmazsa hemen kaybolur |
| `armor_stand` | `{Marker:1b,Invisible:1b,NoGravity:1b,CustomName:"Bilgi",CustomNameVisible:1b}` | Havada duran yazı |

- `HandItems` sağ ve sol el; `ArmorItems` sırası bot, pantolon, göğüslük, miğfer.
- Verdiğin `Pos` yok sayılır; konum her zaman çağrıdaki `x, y, z` olur.
- Bazılarının hazır yolu var: yerde eşya `w.dropItemStack(esya, x, y, z)`, düşen blok `w.summonFallingBlock(x, y, z, "minecraft:stone", 0)`.
- Çağırdığın her varlığı `Tags` ile işaretle; temizlemek tek komut olur: `/kill @e[tag=sahne]`.
