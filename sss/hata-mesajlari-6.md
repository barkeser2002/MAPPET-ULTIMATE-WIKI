# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 6/7 · [önceki](hata-mesajlari-5.md) · [sonraki](hata-mesajlari-7.md)

## Mesaj yok, sonuç da yok

Bazı çağrılar yanlış değerde hata vermek yerine "boş" bir sonuç döndürür:

| Çağrı | Sessizce ne olur | Nasıl anlaşılır |
| --- | --- | --- |
| `mappet.createItem("minecraft:elmas")` | Boş eşya döner; `giveItem` hiçbir şey vermez. | `esya.isEmpty()` |
| `mappet.createBlockState("minecraft:tas", 0)` | Hava döner; `setBlock` bloğu **siler**. | `durum.isAir()` |
| `getEntities` yarıçapı 50'den büyük | Boş liste. | `liste.size()`, [hata avı H23](../calismalar/hata-avi/buyuk-yaricap.md) |
| `getNumber`, `getString` olmayan anahtarda | 0 ve boş yazı. | `st.has("anahtar")`, [hata avı H20](../calismalar/hata-avi/sifir-yok-sanma.md) |
| `spawnNpc` yanlış NPC ya da durum adıyla | `null` döner, NPC gelmez. | `if (!npc)` |
| `spawnEntity` yanlış adla ya da yüklü olmayan yerde | `null` döner, yaratık gelmez. | `if (!at)` |
| `getBlock` yüklü olmayan yerde | Orada ne olursa olsun hava döner. | Oyuncu yakınındayken yeniden dene. |
| `getParticleType`, `getPotion` yanlış adla | `null` döner; bunu kullanan sonraki çağrı bozulur. | `if (!tur)` ile sına, boşsa hiç kullanma. |
| `playSound` yanlış ses adıyla | Ses çıkmaz. | [Efekt adları](../kopya-kagidi/efekt-adlari.md) |
| Var olmayan script adı | Hiçbir şey çalışmaz. | Adı panelden kopyala. |

Blok satırına dikkat: yanlış adla `fill` çağırmak alanı doldurmaz, boşaltır. Büyük alanda kullanmadan önce `isAir()` ile sına.
