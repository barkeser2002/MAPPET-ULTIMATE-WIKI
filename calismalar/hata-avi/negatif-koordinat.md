# Hata avı H11: Haritanın yarısında çalışan zemin denetimi

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](negatif-koordinat-2.md)

**Düzey:** orta · **Konu:** [blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)

## Hatalı kod

```javascript
// ayağının altındaki blok çimense zıplat
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();
    var alt = c.getWorld().getBlock(pos.x, pos.y - 1, pos.z);

    if (alt.getBlockId() === "minecraft:grass") p.addMotion(0, 0.9, 0);
    else p.sendActionBar("§7Çimde değilsin: " + alt.getBlockId());
}
```

## Belirti

Doğma noktasının doğusunda ve güneyinde kusursuz çalışıyor. Batıya ya da kuzeye gidince (X ya da Z eksi olunca) tutarsızlaşıyor: çimin ortasında "çimde değilsin" diyor ve yandaki bloğun adını yazıyor. Blok kenarlarına yakın dururken daha sık oluyor.

## İpucu

Oyuncu `x = -0.3` konumunda duruyor. Hangi bloğun üstünde? `getBlock` bu sayıyı hangi tam sayıya çeviriyor?

## Neden

Blok koordinatları tam sayıdır; `getBlock` ondalık sayı alınca onu tam sayıya çevirir. Bu çevirme ondalık kısmı **atar**, yani sıfıra doğru yuvarlar: `2.7` → `2`, ama `-0.3` → `0`.

Bloklar ise aşağı yuvarlanarak numaralanır: `-0.3` konumu `-1` numaralı bloğun içindedir. Artı tarafta iki yuvarlama aynı sonucu verir, eksi tarafta bir blok kayar. `-0.3` konumundaki oyuncu için script `0` numaralı bloğa, yani yandaki bloğa bakar.
