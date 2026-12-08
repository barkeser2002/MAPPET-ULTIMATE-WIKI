# Script dosyası ve panel ayarları

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 4/6 · [önceki](script-dosyasi-3.md) · [sonraki](script-dosyasi-5.md)

| | Dosya script | Satır içi (`inline = true`) |
|---|---|---|
| Kod nerede | Script panelinde ayrı bir dosyada | Tetikleyicinin içindeki `code` alanında |
| Nasıl çalışır | `function` alanındaki fonksiyon (boşsa `main`) çağrılır | Kod doğrudan, üst düzeyde değerlendirilir (`eval`) |
| Ortam | Kütüphaneler, `require` ve script motoru tam olarak kurulur | Ayrı bir motor; genel kütüphaneler ve `libraries` **yüklenmez**, `require` çalışmaz |
| Olay nesnesi | `c` (IScriptEvent) fonksiyona parametre olarak gelir | `c` global olarak atanır |
| Hata | Script id'si ve satır numarası ile loglanır | `(inline-trigger)` adıyla loglanır |
| Ayar kaydı | Dosyada | Tetikleyici verisinde (`Code`) |

Kısa kod için satır içi, paylaşılan veya birden çok yerde kullanılan kod için dosya scripti kullanılmalıdır.

## Kodu kaydetme ve yeniden yükleme

- **Kaydetme:** Ctrl + S ya da **Kaydet**. Kayıt scripti dosyaya yazar, eski dosyayı yedekler (`AtomicFiles.writeKeepingBackup`), hata kaydını temizler ve scripti yeniden yükler. Boş kod kaydedilmez, dosya değişmez.
- **Güvenlik taraması:** Kayıt sırasında kod zararlı imza taramasından geçer. Zararlı imza varsa kayıt reddedilir, konsola `KAYIT REDDEDILDI` yazılır.
- **Diskte değişiklik:** `scripts.reload_on_change` açıksa, panel dışında değiştirilen benzersiz bir script bir sonraki çalışmada otomatik yeniden yüklenir. Dosyalara en çok saniyede bir bakılır. Kütüphaneler bu yolla yenilenmez; onlar için `/mp script reload` gerekir.
- **Elle yeniden yükleme:** `/mp script reload <id>` tek scripti, `/mp script reload *` bütün scriptleri yeniden yükler. Genel kütüphane yeniden yüklenirse bütün scriptler yeniden başlatılır.
