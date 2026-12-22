# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 7/10 · [önceki](sandbox-6.md) · [sonraki](sandbox-8.md)

- Bir `script dosyası:satır` ve metot çifti ilk görüldüğünde konsola `[Mappet-Raw] <metot> script'ten cagrildi: <dosya:satır> (ham Minecraft nesnesi; olcum, engellenmedi)` yazılır.
- En fazla 4096 çift tutulur.
- Tablo sunucu açık kaldıkça birikir. Sunucu kapanınca ya da `reset` ile silinir.

Komut (yalnızca sunucu konsolu; oyuncu kullanamaz):

| Komut | Ne yapar |
|---|---|
| `/mp security rawusage` | Tabloyu gösterir: `metot: çağrı sayısı \| script'ler` |
| `/mp security rawusage reset` | Tabloyu temizler |

Konsol çıktısı biçimi: `metot: script sırasındaki çağrı | scriptler`. Tablo boşsa: "Sunucu açıldığından (ya da son sıfırlamadan) beri hiçbir script ham Minecraft nesnesi kullanmadı."

## Dosya hapishanesi: script hangi klasöre yazabilir?

Hapis yalnızca script kodunun (Nashorn sınıfları) başlattığı işlemleri kontrol eder. Sunucunun kendisi, Forge ve diğer modlar etkilenmez.

| Klasör | Okuma | Yazma/silme | Karar |
|---|---|---|---|
| Dünya Mappet klasörü (`<dünya>/mappet`, kodda `mappetWorldFolder`) | Evet | Evet | `ALLOW` |
| `<dünya>/audio` (ses deposu) | Evet | Hayır | `READ_ONLY` (hapis reddeder) |
| `texture_store` (sunucu doku deposu) | Evet | Hayır | `READ_ONLY` |
| `<dünya>/scripts` (script dosyaları) | Evet | Hayır (varsayılan log) | `SCRIPTS`, kural `JailPermissions` |
| Sistem geçici klasörü (`java.io.tmpdir`) | Evet | Hayır (varsayılan log) | `TEMP`, kural `ScriptTemp` |
| Diğer her yer | Hayır | Hayır | `OUTSIDE` |

Ek kurallar:

- Yollar gerçek (canonical) hâlleriyle karşılaştırılır. `..` ve sembolik bağlantılar izinli kökten çıkamaz.
- Script bağlantı (symlink, hard link) oluşturamaz (`BAGLANTI`).
