# Kopya kâğıdı: Komutlar

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](komutlar-2.md) · [sonraki](komutlar-4.md)

## Oyun komutları (1.12.2 yazımı)

| Komut | Not |
| --- | --- |
| `/effect <oyuncu> <etki> [saniye] [seviye] [true]` | Son `true` parçacıkları gizler. Kaldırma: `/effect <oyuncu> clear`. |
| `/title <oyuncu> title <json>` | `subtitle` ve `actionbar` aynı biçimdedir. Süreler: `/title <oyuncu> times <giriş> <bekleme> <çıkış>`. |
| `/particle <ad> <x> <y> <z> <dx> <dy> <dz> <hız> [adet] [force]` | `force` uzaktan da gösterir. |
| `/playsound <ses> <kaynak> <oyuncu> [x] [y] [z] [ses] [perde]` | Kaynak zorunludur: `master`, `player`, `hostile`, `ambient`. |
| `/tp <hedef> <x> <y> <z> [yaw] [pitch]` | `~` göreli konumdur. |
| `/gamemode <mod> [oyuncu]` | 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici. |
| `/execute <varlık> <x> <y> <z> <komut>` | Komutu o varlığın yerinden çalıştırır. Yeni sürümlerin `execute as ... run` yazımı 1.12.2'de yoktur. |
| `/summon <varlık> [x] [y] [z] [nbt]` | Varlık çağırır. |
| `/give <oyuncu> <eşya> [adet] [meta] [nbt]` | Eşya verir. |

## Seçiciler

| Yazım | Kimi seçer |
| --- | --- |
| `@s` | Komutu çalıştıranı. `c.executeCommand` içinde olayın subject'i. |
| `@p` | En yakın oyuncuyu. Kalabalıkta yanlış kişiyi seçebilir. |
| `@a`, `@e` | Bütün oyuncuları, bütün varlıkları. |
| `@a[r=10]` | 10 blok içindeki oyuncuları. |
| `@e[type=zombie,r=8,c=1]` | 8 blok içindeki en yakın bir zombiyi. |
| `@a[m=0]`, `@e[tag=hedef]`, `@a[name=Ali]` | Oyun moduna, etikete, ada göre. |

Efsane setlerinin eşyalarında `@s` 6.940, `@p` 3.983 kez geçiyor. Eşyayı kullananı hedeflemek için doğrusu `@s` yazmaktır; `@p` iki oyuncu yan yanayken ötekini seçebilir ([eşyalarda sık hatalar](../rehberler/esya-tetikleyici/sik-hatalar.md)).
