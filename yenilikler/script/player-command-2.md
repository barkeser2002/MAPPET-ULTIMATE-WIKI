# Tetikleyici: player_command (oyuncu komut çalıştırdı)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](player-command.md) · [sonraki](player-command-3.md)

| Anahtar | Tip | Değer |
|---|---|---|
| `command` | string | Komut adı, küçük harf, eklenti öneki olmadan (`essentials:` gibi) olmadan. Örn. `spawn`. |
| `arguments` | string | Komuttan sonraki her şey, tek bir metin olarak, boşlukla birleşmiş. |
| `event` | Forge `CommandEvent` | Ham Forge olayı (iptal için gerekmez, `c.cancel()` yeterli). |

`c.getPlayer()` komutu çalıştıran oyuncuyu verir (`DataContext` olarak `EntityPlayerMP` ile kurulur).

### `cancel()` — `IScriptEvent`

Olayı iptal eder: komut çalıştırılmaz. Tetikleyicinin kalan blokları da durur (`Trigger.trigger` içinde `context.isCanceled()` kontrolü). Olay iptal edilebilir olmalıdır; `EventHandler.trigger` içinde `event.isCancelable()` kontrolü yapılır.

```js
// Sadece "/shop" komutunu, ödül yoksa engelle
function main(c)
{
    if (c.getValue("command") === "shop" && c.getPlayer().getStates().getNumber("vip") < 1)
    {
        c.getPlayer().send("VIP olmadan mağaza açılmaz.");
        c.cancel();
    }
}
```

## Filtre kuralları (CommandTriggerFilter)

Aşağıdaki komut adları (`CommandTriggerFilter.HIDDEN`) tetikleyiciye hiç gönderilmez. Parola bilgisi taşıdıkları için sunucu tarafında gizlidirler:

| Gizli komut adları |
|---|
| `login`, `l`, `log`, `register`, `reg`, `changepassword`, `changepass`, `cp`, `unregister`, `unreg`, `email`, `mail`, `recovery`, `totp`, `2fa`, `captcha`, `verification`, `verify`, `password`, `passwd`, `pass` |
