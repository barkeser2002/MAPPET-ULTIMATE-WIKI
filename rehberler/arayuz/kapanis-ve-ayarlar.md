# Rehber: Kapanışı yakalama ve menü ayarları

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kapanis-ve-ayarlar-2.md)

Oyuncu menüyü ESC ile kapattığında `handler` bir kez daha çağrılır ve `ctx.isClosed()` doğru döner. Temizlik burada yapılır:

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var durum = p.getStates();

    if (ctx.isClosed())
    {
        durum.reset("envcal_hedef");
        durum.reset("envcal_slot");

        return;
    }

    // ... normal işlemler
}
```

Kapanışta yapılacak tipik işler: geçici state'i silmek, döngüyü durduracak bayrağı kaldırmak, oyunu duraklatmak (`Tetris.js` kapanınca `pause` durumuna geçer). Menü açıkken çalışan döngülerin her turda `ctx.isClosed()` kontrol etmesi de gerekir; `sdaw.js` mana döngüsünü böyle durdurur.

Kurucu üzerindeki ayarlar ([IMappetUIBuilder](../../api/IMappetUIBuilder/index.md)):

- `background()`: arkayı karartır.
- `paused(false)`: tek oyunculuda menü açıkken oyun durmasın. Döngüyle çalışan oyun ve sayaç menülerinde gerekli.
- `notClosable()` ya da `closable(false)`: ESC ile kapanmaz. Mutlaka `p.closeUI()` çağıran bir buton koy.
- `transition("zoom", 160)`: açılış animasyonu ve süresi (ms). Türler: `fade`, `slide_up`, `slide_down`, `slide_left`, `slide_right`, `zoom`.

Bileşen animasyonları:

```javascript
var b = ui.button("Yat").id("em_0");

b.background(0x0f3460).color(0xffffff);
b.hover("pulse").click("pulse");
```

`hover` ve `click` yalnızca `pulse` türünü destekler. `animate(tür, süre)` bileşenin açılış animasyonudur; `fade`, `slide_*`, `zoom`, `pulse`, `typewriter`, `progress` türlerini alır.
