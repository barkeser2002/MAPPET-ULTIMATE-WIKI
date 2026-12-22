# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](otomatik-tamamlama.md) · [sonraki](otomatik-tamamlama-3.md)

Örnek: `c.getPl` yazma adımları (oyuncu gözünden)

1. Script `function main(c) {` ile başlar. `c` ilk parametre olduğu için editör onu `IScriptEvent` sayar (`ScriptCompletion.rootType`).
2. `c.` yazılır. Liste açılır ve `IScriptEvent`in metotlarını gösterir: `getScript()`, `getSubject()`, `getPlayer()`, `getWorld()`, ... Her satırın sağında dönüş tipi yazar (ör. `IScriptPlayer`).
3. `g`, `e`, `t`, `P`, `l` yazıldıkça liste daralır. `c.getPl` yazılınca `getPlayer()` en üstte kalır (öneriler önce başlangıç eşleşmesine göre sıralanır).
4. Alttaki çubukta `Enter  1/N` yazar. Bu tip bilindiği için Enter ile kabul edilir.
5. Enter veya Tab'a basılınca `c.getPl` yerine `c.getPlayer()` yazılır. İmleç parantezlerin arasına gelmez, çünkü `getPlayer` parametresizdir. Parametreli bir metotta imleç `(` ile `)` arasına geçer.
6. Yukarı/aşağı ok ile seçim değişir. Fare tekerleği de seçimi değiştirir. Satıra tıklamak o satırı kabul eder. Esc listeyi kapatır.

Noktasız örnek: script içinde `function main(c) { var total = 0; ... tot` yazılırsa ikinci harften itibaren `total` (değişken, tip çıkarılırsa tipiyle) önerilir. `ma` yazınca `mappet` de önerilir. `fu` yazınca `function` anahtar kelimesi listelenir. `var ` veya `function ` yazıp yeni bir ad yazılırken öneri çıkmaz (`ScriptNames.isNaming`).
