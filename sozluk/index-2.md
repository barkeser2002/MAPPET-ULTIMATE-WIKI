# Sözlük

[← Master](../wiki.md)

Parça 2/5 · [önceki](index.md) · [sonraki](index-3.md)

- **Çapa (anchor)**: bileşenin hangi noktasının verilen konuma oturacağı: 0 sol ya da üst, 0.5 orta, 1 sağ ya da alt. Bkz. [yerleşim](../rehberler/arayuz/yerlesim.md).
- **Döngü**: işini yapıp kendini yeniden zamanlayan fonksiyon. Mappet'te bekleyen `while` yerine bu kullanılır. Bkz. [döngü kurma](../rehberler/zamanlama/dongu-kurma.md).
- **Durum (NPC state)**: bir NPC'nin adlandırılmış ayar takımı (görünüm, can, davranış). State ile karıştırma: o veri deposudur. Bkz. [NPC çağırma](../rehberler/npc/npc-cagirma.md).

## E - H

- **ES5**: Nashorn'un konuştuğu JavaScript sürümü. `let`, `const`, ok fonksiyonu ve şablon dizgisi yoktur. Bkz. [ES5 karşılıkları](../kopya-kagidi/es5-karsiliklari.md).
- **Geçici bellek**: `mappet.set` ve `mappet.get` ile kullanılan, sunucu kapanınca silinen depo. Sık okunan ve kalıcı olması gerekmeyen veriler için. Bkz. [geçici bellek](../rehberler/veri-saklama/gecici-bellek.md).
- **Global kütüphane (GlobalLibrary)**: kodu bütün scriptlerin başına eklenen script. Bkz. [ayar dosyası](../rehberler/temeller/ayar-dosyasi.md).
- **Göreli konum**: komutlarda `~` ile yazılan, çalıştıranın yerine göre konum. Arayüzde üst bileşene oranla verilen konum (`rxy`).
- **Grafik katmanı**: `ui.graphics()` ile alınan, üstüne dikdörtgen, renk geçişi, resim ve yazı çizilen bileşen. Bkz. [panel çizimi](../rehberler/grafik/panel-cizimi.md).
- **Handler**: menüdeki her etkileşimde çağrılan fonksiyon. Adı `mappet.createUI(c, "handler")` çağrısında verilir. Bkz. [ilk menü](../rehberler/arayuz/ilk-menu.md).
- **Hizip (faction)**: Mappet'in grup ve ilişki sistemi; oyuncunun her hizipte bir puanı olur.
- **HUD**: menü açmadan ekranda duran görüntü sahnesi. `p.setupHUD` ile açılır. Bkz. [HUD](../rehberler/arayuz/hud.md).
