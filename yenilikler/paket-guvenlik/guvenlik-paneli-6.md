# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](guvenlik-paneli-5.md) · [sonraki](guvenlik-paneli-7.md)

## Yetki listesi (SecurityPermission)

Kimlik (`id`) ve etiket (`tr_TR`: `mappet.gui.security.permission.<id>`). Yeni: `textures`, `models`. Emekli: `security_manage_password`.

| Sabit | id | Türkçe etiket | Not |
|---|---|---|---|
| `ALL_ACCESS` | `all_access` | Tüm yetkiler | Yönetici hariç her yetki |
| `ADMIN` | `admin` | Yönetici | üç güvenlik izni dahil; yalnız owner verip geri alabilir |
| `DASHBOARD` | `dashboard` | Panel erişimi | panele girmek |
| `SETTINGS` | `settings` | Sunucu ayarları | |
| `CRAFTING` | `crafting` | Üretim | üretim masası |
| `QUESTS` | `quests` | Görevler | |
| `EVENTS` | `events` | Olaylar | |
| `FUNCTIONS` | `functions` | Fonksiyonlar | |
| `DIALOGUES` | `dialogues` | Diyaloglar | |
| `REGIONS` | `regions` | Bölgeler | |
| `CONDITION_MODELS` | `condition_models` | Koşul modelleri | |
| `NPCS` | `npcs` | NPC'ler | |
| `FACTIONS` | `factions` | Fraksiyonlar | |
| `CHAINS` | `chains` | Görev zincirleri | |
| `UIS` | `uis` | Arayüz düzenleyici | |
| `SCRIPTS` | `scripts` | Scriptler | |
| `HUDS` | `huds` | HUD'lar | |
| `SOUNDS` | `sounds` | Sesler | |
| `DIMENSIONS` | `dimensions` | Boyutlar | |
| `LOGS` | `logs` | Loglar | |
| `BLOCKS` | `blocks` | Tetikleyici ve blok düzenleyicileri | |
| `ITEM_SCRIPTS` | `item_scripts` | Scriptli eşyalar | |
| `SECURITY_ACCESS` | `security_access` | Güvenlik menüsü | yönetici izni bunu da kapsar |
| `SECURITY_MANAGE_USERS` | `security_manage_users` | Güvenlik kullanıcılarını yönet | yalnız Yönetici izniyle gelir |
| `SECURITY_VIEW_AUDIT` | `security_view_audit` | Denetim kaydını gör | yönetici izni bunu da kapsar |
| `SECURITY_MANAGE_PASSWORD` | `security_manage_password` | Parolayı yönet | **EMEKLİ**: hiçbir şey açmaz, panelde ve presetlerde yok |
