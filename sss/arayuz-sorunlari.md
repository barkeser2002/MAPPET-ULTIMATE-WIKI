# SSS: Menü sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](arayuz-sorunlari-2.md)

## Menü açılmıyor

- `openUI` yalnızca oyuncuda vardır. Subject oyuncu değilse hata çıkar; baştaki `isPlayer()` denetimi sessizce çıkıyor da olabilir.
- `openUI` satırından önceki bir satır hata veriyordur. `/mp script exec @s ad` ile çalıştırıp mesaja bak.
- Menü kurucusu `mappet.createUI(c, "handler")` ile alınır ve `openUI` çağrısına o verilir; bileşenin kendisi (örneğin `ui.button(...)` sonucu) verilmez.

İskelet: [ilk menü](../rehberler/arayuz/ilk-menu.md), alıştırması [çalışma B7](../calismalar/baslangic/ilk-menu.md).

## Butona basıyorum, bir şey olmuyor

1. Butona `.id("ad")` verildi mi? Kimliksiz bileşen handler'ı çağırmaz.
2. `createUI(c, "handler")` içindeki ad, aynı dosyadaki fonksiyonun adıyla harfi harfine aynı mı?
3. Karşılaştırma `String(ctx.getLast())` ile mi yapılıyor? `getLast()` Java dizgisi döndürür; `===` çevirmeden tutmayabilir.
4. Handler'ın ilk satırına `c.getSubject().send("son: " + ctx.getLast());` koy. Mesaj çıkıyorsa handler çalışıyor, sorun karşılaştırmadadır.

## Yazı kutusunun ya da ayarın değeri boş geliyor

- Bileşenin `.id(...)` değeri ile `data.getString(...)` içindeki ad aynı olmalı.
- `p.openUI(ui, true)` ikinci argümanı `true` olmalı. Verilmezse oyuncunun dokunmadığı bileşenlerin ilk değerleri veride bulunmaz.
- Değeri türüne göre oku: yazı `getString`, aç/kapa `getBoolean`, sayı `getDouble` ya da `getInt`. Tablo: [arayüz kopya kâğıdı](../kopya-kagidi/arayuz.md).

## Handler durmadan çalışıyor

Handler yalnızca butonda değil, her etkileşimde çağrılır: yazı kutusuna her harf yazıldığında, kaydırıcı her oynadığında. İşi yalnızca `getLast()` beklediğin buton olduğunda yap ([hata avı H8](../calismalar/hata-avi/her-tusta-handler.md)).
