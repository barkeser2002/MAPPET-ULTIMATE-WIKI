# Kopya kâğıdı: Komutlar

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](komutlar-2.md)

Scriptten `c.executeCommand("...")` ile, oyunda sohbetten yazılır. Köşeli parantez isteğe bağlı kısmı gösterir. Anlatımı: [komut çalıştırma](../rehberler/sohbet-ve-komut/komut-calistirma.md).

## Mappet komutları

| Komut | İş |
| --- | --- |
| `/mp script exec <hedef> <script> [fonksiyon]` | Scripti hedef subject olacak biçimde çalıştırır. Deneme yaparken: `/mp script exec @s ad`. |
| `/mp script eval <kod>` | Tek satır kodu hemen çalıştırır. |
| `/mp state print <hedef>` | Hedefin bütün state'lerini listeler. |
| `/mp state set <hedef> <ad> <değer>` | State yazar. |
| `/mp state add <hedef> <ad> <sayı>`, `state sub ...` | Sayıya ekler, sayıdan çıkarır. |
| `/mp state clear <hedef> [ad]` | State siler; `ad` içinde `*` kalıp olarak geçebilir. |
| `/mp event trigger <hedef> <olay>` | Mappet olayını (event) başlatır. |
| `/mp event stop <olay>` | Süren olayı durdurur. |
| `/mp hud setup <hedef> <sahne>`, `/mp hud close <hedef> [sahne]` | HUD sahnesini açar, kapatır. |
| `/mp npc summon <npc> [durum] [x] [y] [z]` | NPC çağırır. |
| `/mp npc state <hedef> <durum>`, `/mp npc despawn <hedef>` | NPC'nin durumunu değiştirir, NPC'yi kaldırır. |
| `/mp crafting open <oyuncu> <tablo>` | Üretim tablosunu açar. |
| `/mp dialogue open <oyuncu> <diyalog>` | Diyalog açar. |
| `/mp quest accept <oyuncu> <görev>`, `quest complete ...` | Görev verir, tamamlatır. |

State komutlarında hedef olarak `~` yazılırsa sunucu state'i kastedilir. State'e bakmak hata ayıklamanın en kısa yoludur: script "kaydetmedi" sanılan değeri çoğu zaman başka adla yazmıştır.
