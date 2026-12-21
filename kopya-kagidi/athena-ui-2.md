# Kopya kâğıdı: Athena UI (2)

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](athena-ui.md) · [sonraki](athena-ui-3.md)

## Öğe ekleme (ui)

| Çağrı | Ne yapar |
|---|---|
| `rect(x, y, w, h)` | Dikdörtgen; varsayılan panel rengi |
| `text(yazı, x, y)` | Sabit yazı |
| `label(id, yazı, x, y)` | Kimlikli yazı; sonradan değişir |
| `key(tuş, x, y)` | Tuş görünümü; varsayılan 18x18 |
| `button(id, yazı, x, y, w, h)` | Düğme |
| `slider(id, x, y, w, min, max, değer)` | Kaydırıcı; değeri sağında görünür |
| `link(id, yazı, kod, x, y)` | Altı çizili bağlantı |

## Öğe ayarları (element)

| Çağrı | Ne yapar |
|---|---|
| `id(kimlik)` | Olayları ve güncellemeyi bağlar; en çok 32 karakter |
| `color(renk)` | `#RRGGBB`, `#AARRGGBB` ya da ad |
| `scale(0.5 - 4)` | Yazı büyüklüğü (text, label, link) |
| `align("left", "center", "right")` | Hizalama |
| `wh(w, h)` | Genişlik ve yükseklik (rect, key, button, slider) |
| `primary()` | Düğmeyi vurgulu (accent) çizer |
| `step(adım)` | Kaydırıcı adımı; 0 ise serbest |
| `value(sayı)` | Kaydırıcı değeri; tuşta 0'dan büyükse yanar |
| `text(yazı)` | Kaydırıcı başlığı ya da label, button, link yazısı |
| `code(kod)` | Bağlantının tıklanınca göndereceği kod |
