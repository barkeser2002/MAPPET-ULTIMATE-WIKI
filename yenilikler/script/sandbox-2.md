# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](sandbox.md) · [sonraki](sandbox-3.md)

## Nasıl kullanılır

1. Script'iniz çalışmıyorsa önce sunucu konsolunu (log) okuyun. Sandbox satırları `[Mappet-Guard]`, `[Mappet-Jail]`, `[Mappet-CommandGuard]` ile başlar.
2. Sorun türünü aşağıdaki tabloda bulun.
3. Gerekirse kipi değiştirin (sunucu konsolu): `/mp security set ScriptSandbox log` gibi. Değer `off | log | enforce`. `log` engellemez, yalnızca loglar; bu sayede script'inizin hangi işlemi istediğini görürsünüz.
4. `ScriptSandbox` değişikliği yeniden başlatmadan sonra geçerlidir. Diğer kurallar (`JailPermissions`, `ScriptNetwork`, `ScriptTemp`, `CommandGuard`) hemen geçerli olur.

## Script neden çalışmıyor? (belirtiden nedene)

| Belirti / log satırı | Neden | Ne yapmalı |
|---|---|---|
| `[Mappet-Guard] BLOCKED Java.type: <sınıf>` | Sınıf izin listesinde değil (`MappetClassFilter`) | Aynı işi Mappet API'si ile yapın. Listeye ekleme sunucu geliştiricisinin işidir |
| `[Mappet-Jail] YAZMA reddedildi: <yol>` | Yazılan yol izinli köklerin dışında (`JailPaths.Verdict.OUTSIDE`) | Dosya yazmayın; veriyi Mappet depolarına (ör. `ScriptStorage`) yazın. Hapis yalnızca dünya klasörüne ve sistem geçici klasörüne izin verir, o da ayrı kuralla |
| `[Mappet-Jail] OKUMA reddedildi: <yol>` | Okunan yol izinli kökün dışında | Yalnızca dünya klasöründeki dosyaları okuyun |
| `[Mappet-Jail] YAZMA reddedildi: ...` `texture_store` / `audio` klasörü | Salt okunur depo: ses ve doku dosyaları oyunculara dağıtıldığı için yazılamaz (`READ_ONLY`) | Kendi doku dosyalarınızı Mappet'in doku yöneticisi üzerinden ekleyin |
