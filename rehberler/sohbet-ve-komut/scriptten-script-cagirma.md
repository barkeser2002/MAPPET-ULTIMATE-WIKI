# Rehber: Scriptten script çağırma ve veri aktarma

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](scriptten-script-cagirma-2.md)

Bir scripti başka yerden çalıştırmanın komut yolu:

```
/mp script exec <hedef> <script> [işlev] [veri]
```

- Hedef bir oyuncu adı ya da seçicidir; script o oyuncu özne olacak şekilde çalışır. `~` yazılırsa özne olmadan sunucu adına çalışır.
- İşlev yazılmazsa `main` çağrılır.
- Veri NBT biçimindedir ve scriptte `c.getValue` ile okunur.

```
/mp script exec @p sandik main {x:120,y:64,z:-30,tur:"altin"}
```

```javascript
function main(c)
{
    var x = c.getValue("x"), y = c.getValue("y"), z = c.getValue("z");
    var tur = String(c.getValue("tur") || "normal");

    if (x === null || x === undefined) { c.getSubject().send("§cKonum verilmedi."); return; }

    // ...
}
```

Bu, komut bloğundan, başka bir scriptten ya da tıklanabilir mesajdan değer almanın yoludur (`sandikbypolat.js` sandığın konumunu böyle alır).

Koddan çağırmanın yolu `executeScript`:

```javascript
p.executeScript("arcade.js");                    // öznesi p olan main
p.executeScript("arcade.js", "tetris");          // öznesi p olan başka bir işlev
c.getServer().executeScript("temizlik.js");      // öznesiz, sunucu adına
```

`2048.js` oyundan çıkarken oyun salonuna böyle döner: `p.executeScript(HUB)`.

Üçüncü biçim değer de aktarır, ama davranışı farklıdır:

```javascript
p.executeScript("yardimci.js", "topla", 3, 5);
```

Bu biçimde hedef işlev yalnızca verilen değerleri alır (`function topla(a, b)`), olay nesnesi (`c`) gönderilmez. İşlev olaya ihtiyaç duyuyorsa iki değerli biçimi kullan ve veriyi önceden state'e ya da [geçici belleğe](../veri-saklama/gecici-bellek.md) yaz.

Çağrılan script hata verirse hata çağıran scripte de fırlar. Zincirin kopmaması için sar:
