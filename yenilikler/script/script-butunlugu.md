# Script bütünlüğü ve onay (Script Integrity)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](script-butunlugu-2.md)

Sunucuda `scripts` klasörüne panel dışından (dosya düzenleyerek, bir içerik paketini içe aktararak) yazılmış ya da değiştirilmiş bir script'in çalışmasını kontrol eder. Harita yapımcısı panelden kaydettiği her şeyi otomatik onaylı sayar; sunucu sahibi konsoldan onay verir ya da kipi değiştirir.

## Nasıl kullanılır

- Her script'in kod dosyası (`<id>.js`) ile ayar dosyası (`<id>.json`) birlikte bir SHA-256 değeri alır. Bu değer onay kaydıyla karşılaştırılır.
- Kayıtlar `config/mappet_integrity/<dünya>.json` dosyasındadır (dünya adındaki güvenli olmayan karakterler `_` ile değiştirilir). Dosya script klasörünün dışındadır; script'ler onu değiştiremez.
- Sunucu ilk açıldığında kilit dosyası yoksa (ilk kurulum), diskteki tüm script'ler onaylı sayılır ve konsola listelenir. Liste bir kez gözden geçirilmelidir.
- Durumlar:

| Durum | Anlamı |
|---|---|
| `APPROVED` | Disk üzerindeki hali onaylanan hal ile aynı. |
| `CHANGED` (DEGISMIS) | Onaydan sonra diskte değişmiş. |
| `NEW` (YENI) | Diskte var, hiç onaylanmamış. |
| `MISSING` (KAYIP) | Listede var, diskte yok. Çalışacak kod da yok. |
| `ABSENT` | Ne listede ne diskte. Hiç sorulmaz (ör. arayüz script'i). |
