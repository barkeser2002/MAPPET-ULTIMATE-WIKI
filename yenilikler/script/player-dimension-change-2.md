# Oyuncu boyut değiştirdi tetikleyicisi (`player_dimension_change`)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](player-dimension-change.md) · [sonraki](player-dimension-change-3.md)

## Script'e gelen değerler

Bağlam (`DataContext`) oyuncunun kendisi ile iki anahtar içerir. Script tarafında `c.getValue("...")` ile okunur:

| Anahtar | Tip (kodda) | Anlamı |
|---|---|---|
| `from` | sayı (`int` kimliği, Java'da `double` olarak saklanır) | Oyuncunun ayrıldığı boyutun kimliği (`event.fromDim`) |
| `to` | sayı (`int` kimliği, Java'da `double` olarak saklanır) | Oyuncunun şimdi bulunduğu boyutun kimliği (`event.toDim`) |
| `event` | `PlayerChangedDimensionEvent` | Ham Forge olayı (`c.getValue("event")`) |

Not: `from` ve `to` değerleri Minecraft boyut kimlikleridir (ör. Overworld için `0`), Mappet'in boyut adı değil.

## Script API

### `getValue(String key)` — `IScriptEvent` (`c`)

Bağlam değerini anahtarla okur. Dönüş: `Object` (JS'te sayı ya da nesne). Bu tetikleyicide `from`, `to`, `event` anahtarları vardır.

```js
function main(c) {
    var from = c.getValue("from");
    var to = c.getValue("to");

    if (to == 1) {
        c.getPlayer().send("Son'a hoş geldin!");
    }
}
```

Not: `from` ve `to` ondalıklı sayı (`Double`) olarak gelir. JavaScript'te 1 ile 1.0 aynı sayıdır, `to == 1` karşılaştırması doğru çalışır.

## Ayarlar ve komutlar

Bu tetikleyici için ayrı bir ayar ya da komut yoktur. Ayar, sunucu ayarları içindeki tetikleyici listesinde `player_dimension_change` anahtarıyla görünür.

| Anahtar | Tür | Varsayılan | Taraf |
|---|---|---|---|
| `player_dimension_change` (tetikleyici blokları) | Tetikleyici listesi | Boş | Sunucu |
