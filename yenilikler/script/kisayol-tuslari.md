# Kısayol tuşlarını scriptten kurma (setHotkey)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](kisayol-tuslari-2.md)

**Mappet 1.3.13 ve üstü.** Tuş tetikleyicileri (Sunucu ayarları > **Tetikleyici kısayol tuşlarını düzenle...**) artık scriptten de okunur, eklenir ve silinir. Bir güç scripti kendi tuşlarını kendi kurabilir; kurulumda elle tuş eklemek gerekmez. Fare düğmeleri de tetikleyici olabilir.

Metotların hepsi `IScriptServer` üzerindedir (`c.getServer()`). Oyunda denenmedi, Mappet kaynak kodundan yazıldı.

## Metotlar

| Metot | Ne yapar | Dönüş |
|---|---|---|
| `getHotkeys()` | Tetikleyici atanmış tuş kodlarını listeler | Kod listesi (Java listesi: `size()`, `get(i)`) |
| `getHotkeyScript(kod)` | O tuşun çalıştırdığı scriptin kimliği | Metin; tuş boşsa ya da script çalıştırmıyorsa `""` |
| `getHotkeyFunction(kod)` | O tuşun çağırdığı fonksiyon | Metin; yoksa `""` |
| `setHotkey(kod, script, fonksiyon, birakmada)` | Tuşa script bağlar | Kod ya da script geçersizse `false`, yoksa `true` |
| `removeHotkey(kod)` | O tuştaki bütün tetikleyicileri siler | Bir şey silindiyse `true` |

`setHotkey` ayrıntıları:

- `script`: `mappet/scripts` içindeki dosya adı; `.js` uzantısı yazılmaz. `getHotkeyScript` buraya yazdığın metni aynen döndürür.
- `fonksiyon`: boş metin verilirse `main` çalışır.
- `birakmada`: `true` ise fonksiyon tuş bırakılınca da çalışır. Basışta `c.getValue("down")` 1, bırakışta 0'dır.
- Tuşta zaten tetikleyici varsa yenisi onun yerine geçer ve etkinlik koşulu sıfırlanır.
- Değişiklik hemen kaydedilir ve bütün oyunculara gönderilir; yeniden başlatınca da kalır.
