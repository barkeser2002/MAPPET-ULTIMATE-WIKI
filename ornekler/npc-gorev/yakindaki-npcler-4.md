# Örnek: Yakındaki NPC'ler aracı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](yakindaki-npcler-3.md)

## Kod (devamı)

```javascript
function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```

## Ayarlar

- `YARICAP`: arama uzaklığı.
- `butonlar`: buton kimliği ve yazısı; işi `handler` içindedir.

## Nasıl çalışır, nelere dikkat

- Silme iki basışlıdır: 4 saniye içinde ikinci kez basılmazsa bir şey olmaz.
- Yazılan durum NPC'de yoksa Mappet `default` durumuna döner.
- Liste uzaklığa göre sıralandığı için seçim sıra numarasıyla değil kimlikle korunur.

## Geliştirme fikirleri

- Seçili NPC'nin yerinde parçacık çıkar.
- Aynı kimlikten birden çok varsa satırı kırmızı yaz.

## İlgili sayfalar

[ilk menü](../../rehberler/arayuz/ilk-menu.md) · [NPC davranışı](../../rehberler/npc/npc-davranis.md) · [eşya ve NPC sorunları](../../sss/esya-ve-npc-sorunlari.md)
