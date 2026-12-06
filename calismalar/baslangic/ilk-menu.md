# Çalışma B7: İlk menü: not defteri

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ilk-menu-2.md)

**Düzey:** başlangıç · **Süre:** 25 dk · **Önce oku:** [ilk menü](../../rehberler/arayuz/ilk-menu.md), [yerleşim](../../rehberler/arayuz/yerlesim.md)

## Görev

Oyuncunun tek satırlık not saklayabildiği bir menü yap:

- Menü açıldığında kutuda kayıtlı not görünsün.
- "Kaydet" notu saklasın ve menüyü kapatsın. Boş not kaydedilmesin.
- "Sil" notu silsin ve kutuyu boşaltsın, menü açık kalsın.

## İpuçları

- Menü iki fonksiyondur: kuran `main` ve her dokunuşta çağrılan `handler`.
- `handler` yazı kutusuna basılan her tuşta da çağrılır. İşi yalnızca butonun kimliğine bağla: `ctx.getLast()`.
- Kutunun metni `ctx.getData().getString("kimlik")` ile okunur.
