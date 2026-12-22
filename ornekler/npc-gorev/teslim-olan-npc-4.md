# Örnek: Teslim olan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](teslim-olan-npc-3.md)

## Nasıl çalışır, nelere dikkat

- "Teslim oldu" bilgisi NPC'nin `getEntityData()` verisindedir, state'inde değil: durum değişince NPC state'leri silinir, bu veri kalır.
- Karar verilince değer 2 olur; aynı NPC için ikinci karar geçmez.
- "Öldür" seçeneği görevlerdeki öldürme hedefine sayılmaz, çünkü `kill()` öldüren kişi bilgisi taşımaz.

## Geliştirme fikirleri

- `vicdan` puanını [kapı bekçisinde](kapi-bekcisi.md) koşul yap.
- Bağışlanan eşkıya ileride yardıma gelsin.

## İlgili sayfalar

[hasarı yakalama](../../rehberler/hasar/hasari-yakalama.md) · [ilk menü](../../rehberler/arayuz/ilk-menu.md) · [NPC davranışı](../../rehberler/npc/npc-davranis.md)
