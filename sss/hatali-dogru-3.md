# SSS: Hatalı satır, doğru satır

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](hatali-dogru-2.md)

## Hatalı ama sessiz: mesaj yok, sonuç yanlış

| Yazılan | Ne olur | Doğrusu |
| --- | --- | --- |
| `if (rutbe = "vip")` | Herkes VIP sayılır. | `if (rutbe === "vip")`, [H14](../calismalar/hata-avi/tek-esittir.md) |
| `"5" + 1` | `51` olur. | `parseInt("5", 10) + 1`, [H15](../calismalar/hata-avi/yazi-toplama.md) |
| `p.send(p.getName);` | Ad yerine `SimpleDynamicMethod` geçen uzun bir yazı çıkar. | `p.send(p.getName());`, sonda parantez |
| `mappet.createItem("minecraft:elmas")` | Boş eşya döner, `giveItem` hiçbir şey vermez. | `"minecraft:diamond"`: 1.12.2 adı |
| `p.applyPotion(guc, 10, 0, true)` | Yarım saniye sürer. | 10 saniye için `200`, [H25](../calismalar/hata-avi/saniye-tick.md) |

## Hatalı zamanlama: iki uzun örnek

Fonksiyonu vermek yerine çağırmak. `adim()` hemen çalışır, zamanlayıcıya ise onun sonucu gider:

<!-- kontrol: atla -->

```javascript
c.scheduleScript(20, adim(c));
```

Doğrusu, sonunda parantez olmayan bir fonksiyon ya da adı:

```javascript
c.scheduleScript(20, function (e) { adim(e); });
c.scheduleScript("adim", 20);
```

Yerel değişkeni ikinci fonksiyonda beklemek. `can` yalnızca `main` içinde vardır, `goster` onu göremez ve `"can" is not defined` çıkar:

<!-- kontrol: atla -->

```javascript
function main(c)
{
    var can = c.getSubject().getHp();

    goster(c);
}

function goster(c)
{
    c.getSubject().send("Can: " + can);
}
```

Doğrusu, değeri argüman olarak geçirmek:

```javascript
function main(c)
{
    var can = c.getSubject().getHp();

    goster(c, can);
}

function goster(c, can)
{
    c.getSubject().send("Can: " + can);
}
```

Hatayı kendin bulmak istersen: [bozup düzelt dersi](../calismalar/ilk-adimlar/hatayi-oku.md) ve [hata avı](../calismalar/hata-avi/index.md).
