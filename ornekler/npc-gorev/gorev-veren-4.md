# Örnek: Görev veren NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](gorev-veren-3.md)

## Nasıl çalışır, nelere dikkat

- `complete()` hedeflerin bitip bitmediğine bakmaz. Önce `isComplete()` sorulmazsa görev alınır alınmaz ödül verilebilir.
- Bitirme sayısı oyuncunun `quests.<görev>` state'indedir; Mappet bunu kendisi yazar.

## Geliştirme fikirleri

- Listeye `enAzSeviye` ekleyip `p.getXpLevel()` ile süz.
- Tek pencerede birden çok görev göster.

## İlgili sayfalar

[IMappetQuests](../../api/IMappetQuests/index.md) · [ilk menü](../../rehberler/arayuz/ilk-menu.md) · [state kopya kâğıdı](../../kopya-kagidi/state.md)
