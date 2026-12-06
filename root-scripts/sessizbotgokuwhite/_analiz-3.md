# sessizbotgokuwhite.js — analiz

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_analiz-2.md)

## Emir verme
- Konuma git, devriye ve hedefe saldır menüden seçilince menü kapanır ve emir `pick` alanında bekler; oyuncu hedefe ya da zemine bakıp sağ tıklayınca [aimOrder()](aimOrder.md) uygular.
- Hedef `p.rayTrace` ile, olmazsa [aimedPlayer()](aimedPlayer.md) ile bulunur. Düşman sayılma kuralı [hostile()](hostile.md), görüş hattı [visible()](visible.md) içindedir.
- Oyuncuya saldırı ayrı kurallıdır ([eligible()](eligible.md), [playerAttack()](playerAttack.md)); hedef oyuncular [targetPanel()](targetPanel.md) listesinden de seçilir.
- [quickPanel()](quickPanel.md) üç hızlı emir yuvasını düzenler; ana menünün üstündeki üç buton bunlardır.

## Dikkat
- [main()](main.md) aynı tick'te iki kez çalışmayı engeller (boyut ile dünya zamanını belleğe yazar); sağ tık tetikleyicisi iki el için ayrı ayrı gelebilir.
- Yol bulma Minecraft'ın gezgin nesnesiyle yapılır ([navigator()](navigator.md), [walk()](walk.md), [stopPath()](stopPath.md)); Mappet API'sinde karşılığı yoktur.
- Sahip çıkınca döngü durur ve askerlerin yolu kesilir; askerler dünyada, kayıt state'te kalır.
- Sahip başka boyuttayken yalnızca geri çağırma emri kabul edilir.

## İlgili rehberler
- [NPC çağırma ve kaldırma](../../rehberler/npc/npc-cagirma.md)
- [NPC davranışını ayarlama](../../rehberler/npc/npc-davranis.md)
- [Ordu yönetimi](../../rehberler/npc/ordu-yonetimi.md)
