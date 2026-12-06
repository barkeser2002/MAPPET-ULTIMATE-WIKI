# Başlık, aksiyon çubuğu ve alan içi sohbet

[← Teknikler](index.md) · [← Master](../wiki.md)

Sahnedeki herkese replik, oyunculara başlık ve aksiyon çubuğu göndermek için dovus.js vanilla komutlarını `c.executeCommand` ile çalıştırır.

```javascript
// Bir noktanın 40 blok çevresindeki herkese renkli replik
var obj = { text: "", extra: [{ text: kim, color: "gold", bold: true },
    { text: " » ", color: "dark_gray" }, { text: metin, color: "white" }] };
c.executeCommand("tellraw @a[x=" + X + ",y=" + Y + ",z=" + Z + ",r=40] " + JSON.stringify(obj));

// Başlık: önce süreler, sonra alt başlık, en son başlık
c.executeCommand("title " + ad + " times 8 40 12");
c.executeCommand("title " + ad + " subtitle " + JSON.stringify({ text: alt }));
c.executeCommand("title " + ad + " title " + JSON.stringify({ text: ust }));

// Aksiyon çubuğu
c.executeCommand("title " + ad + " actionbar " + JSON.stringify({ text: metin }));
```

## Kurallar
- JSON metni elle birleştirilmez, `JSON.stringify` ile üretilir; addaki ya da replikteki tırnak komutu bozmaz.
- Seçicideki koordinatlar `Math.floor` ile tam sayıya indirilir.
- `§` renk kodları başlık metninde doğrudan çalışır (`"§4§lK.O."`).

## API ile aynı iş
Tek oyuncuya göndermek için komut gerekmez: [`IScriptPlayer.sendTitle`](../api/IScriptPlayer/sendTitle.md), [`IScriptPlayer.sendSubtitle`](../api/IScriptPlayer/sendSubtitle.md), [`IScriptPlayer.sendActionBar`](../api/IScriptPlayer/sendActionBar.md), [`IScriptPlayer.send`](../api/IScriptPlayer/send.md). Komut yolu, seçiciyle alandaki herkese ulaşmak gerektiğinde işe yarar.

Örnek: dovus.js [runCmd()](../root-scripts/dovus/runCmd.md), [mesajHerkes()](../root-scripts/dovus/mesajHerkes.md), [baslik()](../root-scripts/dovus/baslik.md), [actionbar()](../root-scripts/dovus/actionbar.md).
