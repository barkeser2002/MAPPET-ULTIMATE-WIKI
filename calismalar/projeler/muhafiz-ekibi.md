# Proje P3: Muhafız ekibi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](muhafiz-ekibi-2.md)

**Düzey:** proje · **Süre:** 2,5 saat · **Önce oku:** [ordu yönetimi](../../rehberler/npc/ordu-yonetimi.md), [NPC davranışı](../../rehberler/npc/npc-davranis.md) · **Önceki:** [İ5](../ileri/npc-nobetci.md)

## Ne yapacağız

[İ5](../ileri/npc-nobetci.md)'teki tek nöbetçiyi üç kişilik bir ekibe çevireceğiz. Ekip sahibinin arkasında dizilerek doğar ve bir menüden emir alır: beni izle, burada bekle, baktığıma saldır, dağıl. Önce panoda `muhafiz` adında, saldırı hasarı olan bir NPC şablonu hazırla.

## Tasarım

Üç parça birbirinden ayrı durur ve yalnızca kayıt üzerinden konuşur:

- Kayıt: sahibin state'inde tek JSON, `{ uyeler, kip, hedef, bitis }`. `uyeler` NPC kimlikleridir.
- Emirler: kaydı değiştirir ve NPC'lere bir kez uygular.
- Döngü: yarım saniyede bir kaydı gerçekle karşılaştırır. Öleni listeden düşer, hedef ölünce izlemeye döndürür, süre dolunca ya da sahip çıkınca ekibi kaldırır.

Menü yalnızca emir fonksiyonlarını çağırır; NPC'lere kendisi dokunmaz.
