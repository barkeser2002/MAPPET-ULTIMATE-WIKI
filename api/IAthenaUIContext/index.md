# IAthenaUIContext

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Açılmış Athena ekranının bağlamı: son olay ve ekrandaki öğeleri güncelleme.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: `c.getSubject().getAthenaUI()`; hiç ekran açılmadıysa `null`
- Ayrıca bak: [Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar-2.md)

## Olay

- [`getLast`](getLast.md): Son olayı gönderen öğenin kimliğini döndürür; kapanışta boş metindir
- [`getKind`](getKind.md): Son olayın türünü döndürür: `button`, `slider`, `link` ya da `close`
- [`getValue`](getValue.md): Son olayın kaydırıcı değerini döndürür; başka olaylarda 0
- [`getId`](getId.md): Ekranın kimliğini döndürür
- [`isClosed`](isClosed.md): Ekran kapandı mı (oyuncu ya da script tarafından), söyler

## Güncelleme

- [`text`](text.md): Kimliği verilen öğenin yazısını değiştirir
- [`value`](value.md): Kaydırıcının değerini değiştirir ya da tuşu yakar (0'dan büyük) ve söndürür (0)
- [`color`](color.md): Kimliği verilen öğenin rengini değiştirir
- [`close`](close.md): Ekranı kapatır; `oyuncu.closeAthenaUI()` ile aynı işi yapar
