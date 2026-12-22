# Tuş bypass (hotkey override)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](tus-bypass.md) · [sonraki](tus-bypass-3.md)

## Script API

### `setHotkeyOverride(boolean enabled)` — `IScriptPlayer`

- `enabled = true`: Oyuncunun kısayol tuşu atanmış tuşları yalnızca tetikleyiciye gider. Sunucu bu durumu `HotkeyOverrides` içinde kaydeder ve `PacketHotkeyOverride(true)` gönderir.
- `enabled = false`: Tuşlar eski haline döner. Kayıt silinir ve `PacketHotkeyOverride(false)` gönderilir.
- Dönüş: `void`. Sunucu kaydı değişir, ardından oyuncuya paket gönderilir. Oyuncu bağlıyken çağırın; girişte yeniden açmak için aşağıdaki 3. örneğe bakın.

```js
function main(c)
{
    var player = c.getPlayer();
    var on = player.getStates().getNumber("ability_mode") <= 0;

    player.getStates().setNumber("ability_mode", on ? 1 : 0);
    player.setHotkeyOverride(on);
}
```

### `isHotkeyOverride()` — `IScriptPlayer`

- Dönüş: `boolean`. Sunucunun bu oyuncu için en son gönderdiği değer. Sunucu tarafındaki kayda bakar (`HotkeyOverrides.isEnabled`).
- İstemcinin kabul edip etmediğini göstermez. Oyuncu "Sunucu tuşlarımı devralabilsin" seçeneğini kapatmış olabilir.
- Oyuncu çıkış yaptığında kayıt silinir (`EventHandler.java:1074`), bu yüzden `false` döner.

```js
function main(c)
{
    var player = c.getPlayer();

    if (!player.isHotkeyOverride())
    {
        player.setHotkeyOverride(true);
    }
}
```

## Örnek: oyun modu için WASD'yi scripte vermek

Tuş kodları LWJGL kodlarıdır: W = 17, A = 30, S = 31, D = 32.

1. Sunucu ayarlarında dört tetikleyici kısayol tuşu ekle: W, A, S, D. Her birinin tetikleyicisi hareket bilgisini script değişkenine yazabilir. `Aç/kapat modu`nu gerektiğinde aç (tuş bırakma olayı için).
2. Modu açan script:
