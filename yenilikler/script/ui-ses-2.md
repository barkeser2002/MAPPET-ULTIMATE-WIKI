# Script arayüzü ses bileşeni (sound)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](ui-ses.md) · [sonraki](ui-ses-3.md)

### `sound(String sound)` — `IMappetUIBuilder`

Bileşeni ekler ve ses olayını verir. Dönüş: `UISoundComponent`. Örnek olay adları: `minecraft:music.menu`, `minecraft:ui.button.click`, `mappet:quests/done_01`. Ad küçük harf olmalı, en fazla bir iki nokta (`:`) ve boşluk içermemeli; aksi halde ses çalmaz.

```js
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    ui.sound("minecraft:music.menu").loop(true).volume(0.5).category("music");
    c.getSubject().openUI(ui);
}
```

### `sound(String sound)` — `UISoundComponent`

Çalan ses olayını değiştirir. Ses zaten çalıyorsa yeni ses başlar.

```js
uiContext.get("music").sound("minecraft:music.creative");
```

### `volume(float volume)` — `UISoundComponent`

Ses düzeyi, `0` (sessiz) ile `1` (tam, varsayılan). Aralık dışı değerler kırpılır (aşağıya bkz.). Çalan sesi hemen etkiler.

```js
uiContext.get("music").volume(0.25);
```

### `pitch(float pitch)` — `UISoundComponent`

Perde, `0.5` (düşük) ile `2` (yüksek); varsayılan `1`. Çalan sesi hemen etkiler.

```js
uiContext.get("click").pitch(1.5).play();
```

### `loop(boolean loop)` — `UISoundComponent`

`true` ise ses bitince baştan başlar. Arayüz kapanana ya da `stop()` çağrılana kadar sürer. Varsayılan `false`.

```js
ui.sound("minecraft:music.menu").loop(true);
```

### `category(String category)` — `UISoundComponent`

Hangi oyuncu ses kaydırıcısının bu sesi yöneteceğini seçer: `master` (varsayılan), `music`, `record`, `weather`, `block`, `hostile`, `neutral`, `player`, `ambient`, `voice`. Bilinmeyen ad `master` olur. Büyük/küçük harf ve baştaki/sondaki boşluk yok sayılır.

```js
ui.sound("minecraft:music.menu").category("music");
```
