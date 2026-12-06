# Rehber: Minecraft nesnelerine doğrudan erişim

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](minecraft-nesneleri.md) · [sonraki](minecraft-nesneleri-3.md)

İki adı birden deneme ([`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md)): script hem sunucuda hem geliştirme ortamında çalışsın diye önce okunur ada bakar, yoksa karışık ada düşer.

```javascript
function yolBulucu(npc)
{
    var e = npc.getMappetNpc();

    return typeof e.getNavigator === "function" ? e.getNavigator() : e.func_70661_as();
}
```

Ters örnek (`sez2.js`): oyuncuyu sunucudan atmak için `mp.connection.disconnect(...)` okunur adlarıyla yazılmış. Sunucuda `connection` alanı bu adla bulunmadığı için bu dal hiç çalışmaz ve script en sondaki yedeğe, `/kick` komutuna düşer. Yedek sayesinde iş görülür, ama asıl yolun neden çalışmadığı dışarıdan anlaşılmaz. Bu tür zincirlerde hangi yolun çalıştığını logla.

Oyun sınıflarından nesne üretme:

```javascript
var Metin = Java.type("net.minecraft.util.text.TextComponentString");
var BlockPos = Java.type("net.minecraft.util.math.BlockPos");

var konum = new BlockPos(10, 64, -5);
```

Ne zaman gerekir, ne zaman gerekmez:

- Can, hız, konum, bakış, iksir, envanter: API'de var. Doğrudan erişme.
- Vurulma sayacı, hasar almama süresi, yol bulucu: API'de yok. Doğrudan erişim tek yol.
- Hız değişti bayrağı: bu wiki'deki Mappet sürümünde gerekmez; oyuncuda `setMotion` paketi kendisi yollar, diğer varlıklarda `addMotion` bayrağı kaldırır, bkz. [çekme ve kanca](../hareket/cekme-ve-kanca.md).

Dikkat edilecekler:

- Karışık adlar oyun sürümüne özeldir (burada 1.12.2). Başka sürüme taşınan script sessizce bozulur.
- Bir adı kullanmadan önce varlığını sına: `typeof mc.func_70606_e === "function"`.
