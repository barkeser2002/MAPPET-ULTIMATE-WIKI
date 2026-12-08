# Lisans sistemi (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](lisans.md) · [sonraki](lisans-3.md)

| Anahtar | Tür | Varsayılan | Aralık / not |
|---------|-----|-----------|--------------|
| `enabled` | boolean | `true` | Okunur ama sunucuda etkisi yoktur. `false` yazılsa bile kontrol yapılır ve bir not satırı yazdırılır |
| `license_key` | metin | `""` | Boşsa sunucu açılmaz |
| `server_address` | metin | `""` | Boşsa yalnızca makine kimliğiyle doğrulanır. Doluysa istekte `server_ip` olarak gönderilir ve yanıttaki `server_ip` ile eşleşmelidir |
| `grace_days` | sayı | `7` | Çevrimdışı kullanım süresi (gün). Kodda en fazla `30` ile sınırlanır. `0` veya daha küçük değer çevrimdışı kullanımı kapatır |

Komut yoktur.

## Sunucu ve tek oyunculuk ve istemci

| Kurulum | Kontrol edilir mi |
|---------|-------------------|
| Adanmış sunucu (`isDedicatedServer()`) | Evet. `Mappet.serverStarting` içinde, diğer her şeyden önce. Red olursa sunucu `FMLCommonHandler.exitJava(1, false)` ile kapanır |
| Tek oyunculu / entegre sunucu | Hayır. Sunucu başlangıç kontrolü yalnızca adanmış sunucuda çalışır |
| Oyuncu, çok oyunculu sunucuya bağlanır (istemci modu) | `ClientLicenseHandler` çalışır, ama yalnızca yerel kanal olmayan bağlantılarda. Oyuncunun kendi `license_key` değeri yoksa kontrol atlanır ve bağlantı serbest kalır. Anahtarı olan istemci için kontrol yapılır |
| Oyuncu, yerel (local channel) bağlantı | Hayır |

İstemcide bazı durumlar yalnızca konsola `would reject: ...` olarak yazılır, bazıları bağlantıyı keser; hangisinin hangisi olduğu aşağıdaki "Lisans geçersizse ne olur" tablosunun İstemci sütunundadır.

- Red olursa oyuncu bağlantısı şu metinle kesilir: `Mappet lisansi bu sunucuda gecerli degil (<neden>).`
