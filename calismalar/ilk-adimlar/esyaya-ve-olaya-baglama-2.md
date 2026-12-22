# İlk adım A10: Eşyaya ve olaya bağlama

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](esyaya-ve-olaya-baglama.md)

`player_chat` tetikleyicisine bağla:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var mesaj = String(c.getValue("message") || "").trim().toLowerCase();

    if (mesaj !== "!saat") return;            // bizi ilgilendirmeyen mesaj: dokunma

    c.cancel();                               // komutu sohbette gösterme

    var saat = Math.floor((c.getWorld().getTime() / 1000 + 6) % 24);

    p.send("§7Oyunda saat yaklaşık §f" + saat + ":00");
}
```

- `String(... || "")` bilgi gelmezse boş yazı kullanır. Scripti elle çalıştırınca `message` gelmez; bu sayede hata çıkmaz.
- `c.cancel()` olayı iptal eder: sohbette mesaj görünmez, blok kırmada blok kırılmaz. Yalnızca "bu benim işim" dedikten sonra çağır.

Hangi tetikleyici ne getirir: [tetikleyiciler kopya kâğıdı](../../kopya-kagidi/tetikleyiciler.md).

## Kim kimdir

| Tetikleyici | `c.getSubject()` | `c.getObject()` |
| --- | --- | --- |
| Eşyaya sağ tık | Eşyayı kullanan | Varsa tıklanan varlık |
| `player_login`, `player_chat` | Giren, yazan oyuncu | Yok |
| `entity_damaged` | **Hasar alan** | Vuran (varsa) |
| Scriptli eşyayla vuruş | **Vurulan** | Vuran |

Son iki satır herkesi en az bir kez şaşırtır. "Vuranı iyileştir" yazacaksan `c.getObject()` gerekir.

## Kendini sına

1. [A8](tekrar-ve-diziler.md)'deki rastgele ödül scriptini bir eşyaya bağla.
2. Sohbete `!can` yazana canını söyleyen komutu ekle.
3. `block_break` tetikleyicisinde `c.getValue("block")` değerini yazdır ve birkaç farklı blok kır.
