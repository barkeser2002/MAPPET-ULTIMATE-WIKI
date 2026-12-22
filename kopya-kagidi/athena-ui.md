# Kopya kâğıdı: Athena UI

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](athena-ui-2.md)

Athena UI çizim ekranının çağrı tablosu. Kavramlar ve tarifler: [Athena UI çizim ekranı](../rehberler/athena-arayuz/index.md). Yöntemlerin ayrıntısı ve örnekleri: [IAthenaUIBuilder](../api/IAthenaUIBuilder/index.md), [IAthenaUIElement](../api/IAthenaUIElement/index.md), [IAthenaUIContext](../api/IAthenaUIContext/index.md).

## Açma ve kapatma

| Çağrı | Ne yapar |
|---|---|
| `p.hasAthenaUI()` | Oyuncuda athena-ui 1.6.0 ya da üstü var mı |
| `mappet.createAthenaUI(c, "fn")` | Handler'lı builder; `fn` aynı scriptte olmalı |
| `mappet.createAthenaUI()` | Handler'sız builder; olay gelmez |
| `p.openAthenaUI(ui)` | Açar; `false` dönerse açılmadı |
| `p.getAthenaUI()` | Son açılan ekranın bağlamı; hiç açılmadıysa `null` |
| `p.closeAthenaUI()` | Ekranı kapatır |

## Builder (ui)

| Çağrı | Ne yapar |
|---|---|
| `id("main")` | Ekran kimliği; varsayılan `main` |
| `title("...")` | Tuvalin üstündeki başlık |
| `size(w, h)` | 120x80 ile 640x480 arası; varsayılan 320x240 |
| `background(bool)` | Arkadaki karartma ve panel; varsayılan açık |
| `closable(bool)` | Esc ile kapatılabilir mi; varsayılan açık |
| `glyph(karakter, karşılık)` | Yazı tipinde olmayan karakteri eşler; en çok 64 eşleme |
