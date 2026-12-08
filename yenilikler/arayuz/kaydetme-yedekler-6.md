# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](kaydetme-yedekler-5.md) · [sonraki](kaydetme-yedekler-7.md)

## Kurtarma (bozuk dosya)

Bir içerik dosyası boş olduğunda, ayrıştırılamadığında ya da `null` çıktığında `RecoveringReader` şu sırayla davranır:

1. Dosya değişmiş ve son 2 sn (`SETTLE_MILLIS = 2000`) içinde değişmişse **yerinde bırakılır** (editör kaydederken dosyayı boşaltıp yazar; bu aralıkta okuma yapılmasın diye). O anda `.bak` okunur, dosya taşınmaz ve yerine yazılmaz.
2. Değilse bozuk dosya `<ad>.corrupt-yyyyMMdd-HHmmss` adına taşınır (aynı ad varsa `-2`, `-3` ... eklenir, 100'e kadar).
3. `<ad>.bak` ayrıştırılabiliyorsa okunur ve taşınmış dosyanın yerine yazılır (`restored`).
4. `.bak` da yoksa ya da bozuksa sonuç `NONE`'dır; içerik boş nesne olarak yüklenmez (`BaseManager.load` `null` döner).

- Dosya hiç yoksa ya da okunamıyorsa (izin, disk hatası) hiçbir şey taşınmaz; sonuç `NONE`.
- Kurtarma kullanıldığında sunucu konsoluna ve dünya loguna bir satır yazılır ve açık olan operatörlere mesaj gider (`mappet.info.data.recovered`: "içerik dosyası bozuktu. Mappet onu kenara aldı, varsa yedeğini kullandı; ayrıntı sunucu logunda.").
- Aynı satır 10 dakikada bir kez bildirilir (`RecoveryNotices.REPEAT_AFTER_MILLIS`). Yeni dünya açılınca bildirim geçmişi sıfırlanır (`RecoveryNotices.forget`).
- Kullanılan yerler: `BaseManager.getCached` → `NBTToJsonLike.readRecovering` (içerik dosyaları), `ScriptManager` (script kodu; boş dosyada `.bak` kullanılır).
