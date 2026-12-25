# Özel alan

[← Master](../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Özel alan, Mappet'teki kişisel çalışma yerindir: kendi scriptlerin, HUD'ların, arayüzlerin, tuşların, eşya depon ve morph yedeklerin burada durur. `O` tuşuyla ya da `/alan` ile açılır.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

Özel script ayrı bir dil değildir: aynı `c`, aynı `mappet`, aynı API. Ortak panelde çalışan bir scripti buraya yapıştırınca da çalışır. Bilmen gereken iki fark var: sen paylaşmadıkça kodunu yalnız sen ve kurucular görür, çalışma süresi de sınırlıdır.

## Ortak scriptten farkı

| Konu | Ortak script | Özel script |
| --- | --- | --- |
| Yapabildikleri | Dünya, oyuncular, NPC, eşya, komut, arayüz, HUD, Java | Aynısı |
| Kodu kim görür | Scriptler izni olan herkes | Sen, kodunu paylaştıkların ve kurucular |
| Süre sınırı | Yok | Hesap başına saniyede 50 ms |
| Adla çağrılınca | Ortak dosyalarda aranır | Önce senin alanında, sonra ortak dosyalarda aranır |
| Motor | Nashorn | Rhino |
| Yazım | [ES5](../kopya-kagidi/es5-karsiliklari.md) | Aynısı, ayrıca bazı yeni yazımlar |

Yeni yazımlar ok fonksiyonu ve `for (x of liste)` gibi biçimlerdir; ortak script bunları anlamaz. Bellek ayrılmaz: iki tür de sunucunun aynı belleğini kullanır.
