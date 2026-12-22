# SSS: Nasıl yaparım

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 5/6 · [önceki](nasil-yaparim-4.md) · [sonraki](nasil-yaparim-6.md)

## Kayıt, süre, menü

- **Bir değeri nasıl hatırlatırım?** `p.getStates().setNumber("puan", 5);` ve `getNumber("puan")`. [state temelleri](../rehberler/veri-saklama/state-temelleri.md)
- **Bütün sunucuya ortak kayıt nasıl tutarım?** Aynı çağrılar, `c.getServer().getStates()` üstünde.
- **Nasıl bekletirim?** `c.scheduleScript(60, function (e) { p.send("3 saniye geçti"); });` [gecikmeli çalıştırma](../rehberler/zamanlama/gecikmeli-calistirma.md)
- **Bekleme süresi nasıl koyarım?** Son kullanım anını `Date.now()` ile sakla, farka bak. [bekleme süresi](../rehberler/zamanlama/bekleme-suresi.md)
- **Sürekli çalışan bir şeyi nasıl yaparım?** Fonksiyon işini yapıp kendini yeniden zamanlar. [döngü kurma](../rehberler/zamanlama/dongu-kurma.md)
- **Aç/kapa nasıl yaparım?** Bayrak ve jeton. [aç/kapa](../rehberler/zamanlama/ac-kapa.md)
- **Rastgele sayı nasıl üretirim?** 1 ile 6 arası: `1 + Math.floor(Math.random() * 6)`. [çalışma B2](../calismalar/baslangic/zar-at.md)
- **Menü nasıl açarım?** `mappet.createUI(c, "handler")` ile kur, `p.openUI(ui, true);` ile aç. [ilk menü](../rehberler/arayuz/ilk-menu.md)
- **Sohbet komutu nasıl yaparım?** `player_chat` tetikleyicisinde `c.getValue("message")` değerine bak. [sohbet komutu](../rehberler/sohbet-ve-komut/sohbet-komutu.md)
- **Oyun komutu nasıl çalıştırırım?** `c.executeCommand("/time set day");` sunucu yetkisiyle çalışır. [komut çalıştırma](../rehberler/sohbet-ve-komut/komut-calistirma.md)
- **Başka bir scripti nasıl çalıştırırım?** `p.executeScript("ad", "fonksiyon");` [scriptten script çağırma](../rehberler/sohbet-ve-komut/scriptten-script-cagirma.md)
- **Yalnızca bana nasıl çalışır?** Adını bir listede ara, yoksa çık. [yetki kontrolü](../rehberler/temeller/yetki-kontrolu.md)
