# Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](dogrulanmis-client-3.md) · [sonraki](dogrulanmis-client-5.md)

## Yeniden denetim takvimi (RecheckSchedule)

- İlk el sıkışma tamamlanınca oyuncu izlemeye alınır; ilk yoklama **bir aralık sonra** gelir.
- Yoklama zamanı gelince sunucu rastgele 32 baytlık nonce üretir ve paket gönderir; client yanıt verir; yanıt doğrulanırsa bir sonraki yoklama yine bir aralık sonra planlanır.
- Yanıt süresi (30 sn) dolarsa oyuncuya bir kez bildirim gider, bir aralık sonra yeniden yoklanır. Bu kez de yanıt gelmezse yalnız log yazılır (bildirim tekrarlanmaz).
- `ClientRecheck = 0` ise zamanlama hiç başlamaz.
- Oyuncu çıkınca izleme silinir.

## İstemcide bilinen sunucular (KnownServers)

- Dosya: `config/mappet/known_servers.json` (client'ın yapılandırma klasörü). İçerik: `adres -> parmak izi` (JSON).
- Adres biçimi: `host:port`, küçük harf. Port yoksa `25565`. IPv6 her zaman köşeli parantezli (`[::1]:25565`).
- Bağlanırken:
  - Kayıt yoksa (`FIRST_SEEN`): parmak izi kaydedilir ve oturum açılır. Oyuncuya "ilk güvenli bağlantı" mesajı gider.
  - Kayıt aynıysa (`MATCH`): oturum `VERIFIED`.
  - Kayıt farklıysa (`MISMATCH`): oturum **açılmaz**; oyuncuya kayıtlı ve şimdiki parmak izinin ilk 16 karakteri gösterilir. Sunucu sahibi anahtarı değiştirdiyse ilgili satırı silip yeniden bağlanmak yeterlidir.
  - Adres çözülemezse (`UNCHECKED`): oturum açılır ama sunucu doğrulanmış sayılmaz; hiçbir şey kaydedilmez.
- Dosyaya her bağlanmada yeniden okunur; oyun açıkken elle silinen kayıt sonraki bağlantıda geçerli olur.
