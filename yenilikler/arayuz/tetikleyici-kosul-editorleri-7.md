# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](tetikleyici-kosul-editorleri-6.md) · [sonraki](tetikleyici-kosul-editorleri-8.md)

### Ortak: `CommandTriggerFilter` (`api/triggers/`)

- `player_command` tetikleyicisi için kurallar. Giriş ve şifre komutları (ör. `login`, `register`, `changepassword`, `email`, `2fa`, `captcha`, `verify`, `password`) hiç scriptlere gitmez (`visible(String)` false döner).
- `enter()` / `exit()` ile tetikleyici zaten çalışıyorsa, bu tetikleyicinin kendi çalıştırdığı komut tekrar tetiklemez (döngü önlemi).
- Komut adı `name(String)` ile küçük harfe çevrilir ve `plugin:` öneki atılır.

## Koşul blokları

- `WorldTimeConditionBlock` (`world_time`): `check` (`TimeCheck`: `DAY`, `NIGHT`, `RANGE`), `min`, `max` (varsayılan 0 ve 24000). Panelde tip düğmesi (`GuiCirculateElement`) ile seçilir. `RANGE` değilse "Aralık" kartı panelden kaldırılır (yerinde boş kart bırakılmaz).
- Tüm koşul panelleri `GuiAbstractConditionBlockPanel`'den türer. Yeni görünümde kart yapısı, `not` ve `or` bayrakları (`GuiFlags`) bu sınıfta çizilir.
- `GuiCheckerElement` iki mod arasında geçer; yeni görünümde blok sayısı düğmede gösterilir.

## Ayarlar ve komutlar

| Anahtar | Tür | Varsayılan | Taraf | Açıklama |
|---|---|---|---|---|
| `new_look` (Yeni görünüm; `mappet.config.gui.new_look`) | Boolean | `true` | İstemci | Editörlerin Style A görünümünü açar/kapatır. Değişiklik panel bir sonraki açılışta geçerlidir. Kod: `Mappet.guiNewLook` |

Komut yok; bu pencereler yalnız istemci arayüzüdür.

## Arayüz nasıl çalışır

Yeni görünüm (`GuiMappetDashboard.isNewLookEnabled()`) açıksa:
