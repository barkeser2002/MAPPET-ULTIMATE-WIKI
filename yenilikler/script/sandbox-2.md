# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/10 · [önceki](sandbox.md) · [sonraki](sandbox-3.md)

## Nasıl kullanılır

1. Script'iniz çalışmıyorsa önce sunucu konsolunu (log) okuyun. Sandbox satırları `[Mappet-Guard]`, `[Mappet-Jail]`, `[Mappet-CommandGuard]` ile başlar.
2. Sorun türünü aşağıdaki tabloda bulun.
3. Gerekirse kipi değiştirin (sunucu konsolu): `/mp security set ScriptSandbox log` gibi. Değer `off | log | enforce`. `log` engellemez, yalnızca loglar; bu sayede script'inizin hangi işlemi istediğini görürsünüz.
4. `ScriptSandbox` değişikliği yeniden başlatmadan sonra geçerlidir. Diğer kurallar (`JailPermissions`, `ScriptNetwork`, `ScriptTemp`, `CommandGuard`) hemen geçerli olur.
