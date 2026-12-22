# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/10 · [önceki](sandbox-2.md) · [sonraki](sandbox-4.md)

## Script neden çalışmıyor? (belirtiden nedene)

| Belirti / log satırı | Neden | Ne yapmalı |
|---|---|---|
| `[Mappet-Guard] BLOCKED Java.type: <sınıf>` | Sınıf izin listesinde değil (`MappetClassFilter`) | Aynı işi Mappet API'si ile yapın. Listeye ekleme sunucu geliştiricisinin işidir |
| `[Mappet-Guard] KAYIT REDDEDILDI` ya da `CALISTIRILMADI: <ifade>` | Kod taraması yasak bir ifade buldu; yorumdaki ifade de sayılır (`MappetScriptGuard`) | Günlükte yazan ifadenin geçtiği bölümü silin. İnternet isteği için [`c.httpGet`](http.md) kullanın |
| `[Mappet-Jail] YAZMA reddedildi: <yol>` | Yazılan yol izinli köklerin dışında (`JailPaths.Verdict.OUTSIDE`) | Dosya yazmayın; veriyi Mappet depolarına (ör. `ScriptStorage`) yazın. Hapis yalnızca dünya klasörüne ve sistem geçici klasörüne izin verir, o da ayrı kuralla |
| `[Mappet-Jail] OKUMA reddedildi: <yol>` | Okunan yol izinli kökün dışında | Yalnızca dünya klasöründeki dosyaları okuyun |
| `[Mappet-Jail] YAZMA reddedildi: ...` `texture_store` / `audio` klasörü | Salt okunur depo: ses ve doku dosyaları oyunculara dağıtıldığı için yazılamaz (`READ_ONLY`) | Kendi doku dosyalarınızı Mappet'in doku yöneticisi üzerinden ekleyin |
