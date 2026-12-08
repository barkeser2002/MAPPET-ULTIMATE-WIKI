# Tuş bypass (hotkey override)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](tus-bypass-2.md) · [sonraki](tus-bypass-4.md)

```js
function main(c)
{
    var player = c.getPlayer();

    player.getStates().setNumber("wasd_game", 1);
    player.setHotkeyOverride(true);
    player.send("WASD oyun modu açık. Çıkmak için /wasd_off yaz.");
}
```

3. Oyuncu bağlandığında modu yeniden aç. Override sunucu kaydında yalnızca çıkışta silinir, oyuncu yeniden bağlandığında istemci devralmayı kendiliğinden geri getirmez (bkz. Sınırlar):

```js
function main(c)
{
    var player = c.getPlayer();

    if (player.getStates().getNumber("wasd_game") > 0)
    {
        player.setHotkeyOverride(true);
    }
}
```

4. Her W/A/S/D tetikleyicisi, tuşun kodunu `key`, durumunu `down` değişkeninde alır. Hareketi script kendisi uygulamak zorundadır; override açıkken bu tuşlarda vanilla yürüyüş devre dışıdır.

## Ayarlar ve komutlar

| Yol (McLib ayar ekranı) | Tür | Varsayılan | Taraf | Açıklama |
|---|---|---|---|---|
| `controls.server_hotkey_override` (Türkçe: "Sunucu tuşlarımı devralabilsin") | Boolean | `true` | İstemci | Kapalıysa `PacketHotkeyOverride(true)` yok sayılır, hiçbir tuş tutulmaz. Kapatma paketi yine alınır. |

Komut yok. Tetikleyici kısayol tuşları ayrıca sunucu ayarları (`ServerSettings.hotkeys`) içinde saklanır ve `hotkeys.json` dosyasından taşınır (`ServerSettings.java:191-200`).

## Arayüz nasıl çalışır

Ayar, Minecraft'ın Seçenekler > Mappet (McLib) ekranında `controls` kategorisindedir. İngilizce etiket: "Let servers take over my keys". Açıklama: sunucudaki bir script, tuş tetikleyicisi atanmış tuşların yalnızca o tetikleyiciyi çalıştırmasını sağlayabilir. Escape, F1 ve F3 her zaman çalışır.
