# Hata avı H16: Kimsenin sohbeti görünmüyor

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

**Düzey:** başlangıç · **Konu:** [sohbeti değiştirme](../../rehberler/sohbet-ve-komut/sohbeti-degistirme.md) · **Önceki:** [B12](../baslangic/sohbete-cevap.md)

## Hatalı kod

```javascript
// player_chat tetikleyicisi
function main(c)
{
    c.cancel();

    var p = c.getSubject();
    var mesaj = String(c.getValue("message"));

    if (mesaj !== "!can") return;

    p.setHp(p.getMaxHp());
    p.send("§aCanın doldu.");
}
```

## Belirti

`!can` çalışıyor. Ama script eklendiğinden beri kimsenin yazdığı sohbette görünmüyor.

## İpucu

Kodu "merhaba" yazan bir oyuncu için baştan sona oku. Fonksiyondan çıkana kadar hangi satırlar çalışıyor?

## Neden

`player_chat` **her** mesajda çalışır. `c.cancel()` olayı iptal eder, yani mesajın sohbete düşmesini durdurur. Burada koşuldan önce geldiği için komut olmayan mesajlar da iptal ediliyor; sonraki satırdaki `return` artık bir şeyi geri getirmez.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();
    var mesaj = String(c.getValue("message"));

    if (mesaj !== "!can") return;

    c.cancel();
    p.setHp(p.getMaxHp());
    p.send("§aCanın doldu.");
}
```

## Ders

- Sıra: önce "bu olay beni ilgilendiriyor mu", sonra iptal, sonra iş.
- Aynı hata başka tetikleyicilerde daha ağır sonuç verir: `block_break` içinde kimse blok kıramaz, `entity_damaged` içinde kimse hasar almaz.
- İptal eden scripti hep **ilgisiz** bir örnekle de dene: başka bir mesaj, başka bir blok, başka bir yaratık.
- Script iptalden sonra hata verirse olay yine iptal kalır. `cancel` satırını, işi yapacağın kesinleşince yaz.
