# NPC örneklerini kurma

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](kurulum-2.md)

Bu bölümdeki örneklerin ortak kurulum adımları. Örnek sayfaları yalnızca hangi tetikleyiciye hangi fonksiyonun bağlanacağını yazar; nasıl yapılacağı burada. Düğme adları Türkçe panele göredir, İngilizcesi parantez içindedir.

## Scripti ekle

1. Mappet panelini aç (varsayılan tuş `=`), Scriptler (Scripts) sekmesine geç.
2. Yeni script oluştur, adını örnekteki dosya adıyla aynı yaz: `kapi-bekcisi` gibi, `.js` olmadan.
3. Sayfadaki "Dosya" bağlantısından kodun tamamını kopyala, yapıştır, kaydet.
4. Dosyanın başındaki büyük harfli ayarları kendi haritana göre değiştir.

## NPC oluştur

1. NPC'ler (NPCs) sekmesinde yeni bir NPC ekle. Verdiğin ad onun kimliğidir; scriptlerdeki `npc: "haydut"` bunu arar.
2. Genel (General) sekmesinde görünüşünü ve fraksiyonunu, Can (Health) ve Hasar (Damage) sekmelerinde gücünü ayarla.
3. NPC aracıyla bir bloğa sağ tıklayarak ya da `/mp npc summon <kimlik>` komutuyla dünyaya koy.

## Tetikleyiciyi bağla

1. NPC'nin Davranış (Behavior) sekmesinde ilgili satırı bul: NPC etkileşim tetikleyicisi (On NPC interaction trigger), NPC tik tetikleyicisi (On NPC tick trigger), NPC hasar alma tetikleyicisi (On NPC getting damaged trigger) ya da NPC ölüm tetikleyicisi (On NPC death trigger).
2. Bir Script bloğu ekle, script adını ve sayfadaki fonksiyon adını yaz.
3. Sayfada Sıklık (Frequency) verilmişse aynı sayıyı yaz. 20, saniyede bir demektir; boş bırakılan tik tetikleyicisi saniyede 20 kez çalışır.

## Dünyadaki NPC eski hâlinde kalır

Panelde yaptığın değişiklik, daha önce konmuş NPC'ye geçmez. NPC'yi silip yeniden koy ya da `/mp npc state <hedef> default` ile durumunu yenile. "Bağladım ama çalışmıyor" sorununun en sık nedeni budur.
