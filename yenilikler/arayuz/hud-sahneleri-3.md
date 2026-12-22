# HUD sahneleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](hud-sahneleri-2.md) · [sonraki](hud-sahneleri-4.md)

## Ayarlar ve komutlar

| Komut | Ne yapar |
|---|---|
| `/mp hud setup <target> <id>` | `<target>` oyuncusuna `<id>` sahnesini ekler. Sahne zaten açıksa baştan başlar. |
| `/mp hud close <target> [id]` | `<target>` oyuncusunda `<id>` sahnesini kapatır. `[id]` verilmezse oyuncunun tüm HUD sahneleri kaldırılır. |
| `/mp hud morph <target> <id> <index> <nbt>` | Açık sahnenin `<index>` konumundaki morph'unu NBT ile yapılan morph ile değiştirir. |

| Ayar | Yol | Tür | Varsayılan | Taraf |
|---|---|---|---|---|
| Yeni görünüm | `gui.new_look` (McLib ayar ekranında "Yeni görünüm") | açık/kapalı | açık | yalnız istemci |

Yeni görünüm kapatılırsa panel eski düzende açılır. Değişiklik panel bir sonraki açılışta geçerli olur.

## Arayüz nasıl çalışır

**Açılış.** Sahne paneli Mappet dashboard içinde `ContentType.HUDS` tipiyle açılır. Panel başlığı "HUD sahneleri" (`mappet.gui.panels.huds`) olur. Dashboard'a erişim izni "HUD'lar" (`mappet.gui.security.permission.huds`) ile verilir.

**Yeni görünüm (Stil A).** Dünya görünür kalır. Sol tarafta 170 piksel genişliğinde (`SIDE_WIDTH`) bir sütun vardır ve iki kart içerir:

| Kart | Başlık | İçerik |
|---|---|---|
| Sahne | "Sahne" (`mappet.gui.huds.cards.scene`) | Görüş alanı, "F1'de gizle", "Genel" |
| Morph | "Morph" (`mappet.gui.huds.cards.morph`) | Başlıktaki düğme ile morph listesi; seçili morph'un adı, morph düzenleyici, "Ortografik", X/Y, "Sona erme" |

- Morph seçili değilse morph kartında "Seçili morph yok..." (`mappet.gui.huds.no_morph`) yazısı görünür.
- Dönüşüm kartı dünyanın altında ortada durur (190 x 70).
- Yalnız kartların arka planı çizilir; dünya arka planı yoktur.
