# Script bütünlüğü ve onay (Script Integrity)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](script-butunlugu.md) · [sonraki](script-butunlugu-3.md)

- `CHANGED` ve `NEW` "onaysız" sayılır. `MISSING` onaysız sayılmaz.
- Onay şu yollarla verilir:
  - Panelde script'i kaydetmek onaydır (`ServerHandlerContentData` içinden `afterPanelChange`).
  - Panelde yeniden adlandırma, yeni ada onay taşır (yalnız dosya verisi gönderildiyse onaylanır).
  - Konsolda `/mp security approve <script>` veya `/mp security approve all`.
  - Pakete `/mp pack import` ile gelen script'ler otomatik onaylanmaz (bkz. aşağıda).
- Panelde silme kaydı da siler. Panelde klasör yeniden adlandırma ve silme kayıtları taşır ya da siler.

## Kip farkı: off / log / enforce

Kip `config/mappet_security.json > Hardening > ScriptIntegrity` anahtarındadır. Varsayılanı `log`dur. Tanınmayan bir değer `log` sayılır.

| Kip | Onaysız script | Bildirim | Liste ve kayıt |
|---|---|---|---|
| `off` | Çalışır. Denetim yapılmaz. | Açılışta "Kip: off" yazılır. Bildirim yok. | Kilit dosyası ilk kurulumda yine yazılır. Panel kaydı onayı yine işler (kip kontrol etmez). |
| `log` | Çalışır. | Konsola hata satırı, denetim kaydına (audit) satır, `SECURITY_ACCESS` yetkisi olan oyunculara mesaj. Aynı id+hash için bir kez. | Tam liste. |
| `enforce` | Çalışmaz: `Script.start` içinde `ScriptException` fırlatılır. Kütüphane ya da modül onaysızsa, onu kullanan script de çalışmaz. | Aynı, "CALISTIRILMADI" / "It was not run" mesajıyla. | Tam liste. Ayrıca script kodu her çalıştırmada diskten okunur (`setReadFromDisk`). |

Denetim yalnız çalıştırma yolunda yapılır (`Script.start`): script'in kendisi, birleştirilen her kütüphane (`globalLibraries` ve script'in `libraries` listesi) ve `require` ile alınan modüller. Panelde script yüklenirken denetim yoktur.
