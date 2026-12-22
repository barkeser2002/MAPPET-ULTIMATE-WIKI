# Yeni görünüm (Stil A)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](yeni-gorunum-2.md) · [sonraki](yeni-gorunum-4.md)

- Panel kayıt sırası değişmemiştir. McLib ilk on panele numpad tuşlarını bu sıraya göre verir (aşağıdaki "Kısayollar").

## Yol çubuğu (Breadcrumb)

- Yol: panelin adı, sonra içeriğin id'sindeki klasörler, en sonda içerik adı. Örnek: `Görevler / esnaf / kılıç` (ayraç ` / `).
- `Breadcrumb.parts()` id'yi `/` ile böler ve boş parçaları atar.
- Sığmazsa sırayla kısaltılır (`Breadcrumb.fit()`):
  1. Panel adından sonraki klasörler soldan başlayarak tek tek gizlenir, yerlerine `...` yazılır: `Görevler / ... / kılıç`.
  2. Panel adı da gizlenir: `... / kılıç`.
  3. Yalnızca içerik adı kalır ve sonu `...` ile kesilir.
- Yol, içerik seçili değilken yalnızca panel adından oluşur ve soluk renkte çizilir.
- Durum yazısı, yol için en az 60 px yer kalırsa gösterilir.

## Panellerin üst çubuğu

Durum (içerik seçiliyken), renkli nokta ile:

| Yazı (`tr_TR`) | Anahtar | Renk | Ne zaman |
|---|---|---|---|
| Kaydedildi | `mappet.gui.panels.status.saved` | yeşil `0xff55dd77` | Veri sunucudaki ile aynı |
| Kaydedilmedi | `mappet.gui.panels.status.unsaved` | turuncu `0xffffb347` | Veri değişti, henüz gönderilmedi |
| Salt okunur | `mappet.gui.panels.status.read_only` | gri `0xff8a94a3` | Düzenleyici kapalı (yetki yok ya da içerik kilitli) |
