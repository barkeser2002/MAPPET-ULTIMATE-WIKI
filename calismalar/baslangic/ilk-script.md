# Çalışma B1: İlk script: selam ve kullanım sayacı

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ilk-script-2.md)

**Düzey:** başlangıç · **Süre:** 10 dk · **Önce oku:** [script iskeleti](../../rehberler/temeller/script-iskeleti.md), [mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)

## Görev

`selam` adında bir script yaz:

- Çalıştıran oyuncuyu adıyla selamlasın.
- Kaçıncı kez çalıştırdığını söylesin. İlk seferde farklı bir cümle kursun.
- Oyuncu olmayan bir şey (komut bloğu, NPC) çalıştırırsa hata vermeden çıksın.

## İpuçları

- Giriş fonksiyonu `main(c)` olur; çalıştıran `c.getSubject()` ile alınır.
- Sayacı değişkende tutma; script her çalıştığında sıfırdan başlamaz ama değişken bütün oyuncular için ortaktır. Oyuncuya özel sayı state'te durur.
- `add` hem artırır hem yeni değeri döndürür.

## Çözüm

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var sayi = Math.floor(p.getStates().add("selam_sayi", 1));

    if (sayi === 1)
    {
        p.send("§aHoş geldin §f" + p.getName() + "§a, bu ilk selamın.");
    }
    else
    {
        p.send("§7Merhaba §f" + p.getName() + "§7, bu " + sayi + ". selamın.");
    }
}
```

## Neden böyle

- `if (!p || !p.isPlayer()) return;` satırı her scriptin ilk işidir. Bu satır olmadan script bir komut bloğundan çağrıldığında `p.send` hata verir.
- State sayıları ondalıktır. `Math.floor` olmadan mesajda `2.0` görürsün.
- Anahtar `selam_sayi` diye script adıyla başlıyor. Bütün scriptler aynı state deposunu paylaşır; `sayi` gibi genel bir ad başka scriptle çakışır.
- `§a`, `§7`, `§f` renk kodlarıdır, bkz. [renk kodları](../../kopya-kagidi/renk-kodlari.md).
