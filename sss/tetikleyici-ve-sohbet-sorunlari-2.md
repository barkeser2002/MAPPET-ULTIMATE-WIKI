# SSS: Tetikleyici ve sohbet sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/5 · [önceki](tetikleyici-ve-sohbet-sorunlari.md) · [sonraki](tetikleyici-ve-sohbet-sorunlari-3.md)

## Tetikleyiciye bağladım, hiç çalışmıyor

1. Scripti elle çalıştır: `/mp script exec @s ad fonksiyon`. Hata varsa önce onu çöz. Script adı yanlışsa komut da tetikleyici de sessiz kalır.
2. Fonksiyonun ilk satırına, denetimlerden de önce, `c.send("tetiklendi");` koy. Yazı çıkıyorsa tetikleyici çalışıyor, koşullardan biri eliyordur.
3. Panelde doğru tetikleyiciyi mi doldurdun? Adları yakın olanlar karışır: `block_click` sol tık, `block_interact` sağ tık.
4. Script bloğundaki fonksiyon adı dosyadakiyle aynı mı? Boşsa `main` çalışır.
5. Ayar bu dünyaya mı ait? Tetikleyiciler dünyayla birlikte saklanır; başka dünyaya yalnızca script dosyasını taşırsan tetikleyiciyi orada yeniden kurman gerekir.

`block_click`, `player_open_container` ve `player_close_container` için ayrıca: Mappet 1.3.38'den eski sürümlerde bu üçü yalnızca oyunun içinde açılan dünyada (tek oyunculu, LAN) çalışır, ayrı çalışan sunucuda hiç gelmez. Orada `block_break`, `block_interact` ya da scriptli eşyayı kullan. 1.3.38'den itibaren sunucuda da çalışacak biçimde yazıldılar.

## Sağ tıklayınca script iki kez çalışıyor

Minecraft sağ tıkı iki el için ayrı ayrı dener. `block_interact` ve `player_entity_interact` bu yüzden tek tıkta iki kez gelebilir: biri ana el, biri öbür el. İkincisini ele:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("hand")) === "off") return;

    p.send("§aBloğa bir kez tıkladın.");
}
```

`=== "off"` yazmak `!== "main"` yazmaktan iyidir: elle çalıştırınca `hand` hiç gelmez ve script yine çalışır.
