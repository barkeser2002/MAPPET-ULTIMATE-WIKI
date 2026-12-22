# lokiiluzyon.js — analiz

[← lokiiluzyon.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
`spawnNpc` ile "illusion" NPC'si oluşturulur; morph, dönüş, can ve eşya kullanandan kopyalanır. Kullanan ardından izleyici moduna geçer.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- Mappet NPC panelinde `illusion` adlı bir NPC olmalıdır. Kopyanın kendini silmesi için NPC'nin tick tetikleyicisine [lokiiluzyontick](../lokiiluzyontick/index.md) bağlanır.
- `gamemode 3` komutunda sabit bir oyuncu adı vardır; `p.getName()` ile değiştirmeniz önerilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Baktırma: bakışı çevirme ve kilitleme](../../rehberler/hareket/baktirma.md)
- [Başkasının morph'una dönüşme](../../rehberler/morph/baskasinin-morphu.md)
- [NPC çağırma ve kaldırma](../../rehberler/npc/npc-cagirma.md)
- [Süreli illüzyon: kendini kopyalayan NPC](../../rehberler/npc/illuzyon.md)
