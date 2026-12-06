# Rehber: Tuş atama: keybind ve getHotkey

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tus-atama-2.md)

Menü açıkken klavye tuşları `keybind` ile yakalanır. Tuşa basılınca `handler` çağrılır ve `ctx.getHotkey()` atanan eylem adını verir.

```javascript
function render(c, p, s)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.paused(false);
    // ... katmanlar

    var root = ui.getCurrent();

    root.keybind(203, "left", "Sola");      // sol ok
    root.keybind(30, "left", "Sola");       // A
    root.keybind(205, "right", "Sağa");     // sağ ok
    root.keybind(32, "right", "Sağa");      // D
    root.keybind(57, "space", "Başla / devam");
    root.keybind(19, "restart", "Yeni oyun");

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var key = String(ctx.getHotkey());

    if (key.length === 0) return;      // tuş değil, başka etkileşim

    if (key === "left") hareket(p, -1);
    else if (key === "right") hareket(p, 1);
}
```

- `keybind(tuşKodu, eylem, etiket)`: etiket, oyuncunun gördüğü tuş listesinde çıkar.
- Aynı eyleme birden çok tuş bağlanabilir (ok tuşu ve WASD).
- Ek argümanlar `ctrl`, `shift`, `alt` ister: `keybind(31, "save", "Kaydet", true)` Ctrl+S.
- Tuş atamasını kök bileşene (`ui.getCurrent()`) yapmak menünün her yerinde çalışmasını sağlar.

Tuş kodları LWJGL klavye kodlarıdır:

- Oklar: yukarı 200, aşağı 208, sol 203, sağ 205.
- W 17, A 30, S 31, D 32. Q 16, E 18, R 19, U 22, P 25.
- Z 44, X 45, C 46, M 50.
- 1'den 9'a: 2'den 10'a. 0 tuşu 11.
- Boşluk 57, Enter 28, Tab 15.
