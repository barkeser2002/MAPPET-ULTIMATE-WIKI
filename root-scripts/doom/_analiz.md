# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_analiz-2.md)

## Ne yapar
Oyuncuya zırh (Tech) ve büyü (Magic) adlı iki enerji havuzuyla çalışan bir güç seti verir: 11 yetenek, üç kademeli uçuş, sol üstte sürekli duran bir HUD ve tıklanabilir bir ayar paneli. Scriptin içinde tuş kodu yoktur. Her yetenek ayrı bir fonksiyondur; hangi tuşa, eşyaya, NPC'ye ya da komuta bağlanacağını sunucu sahibi seçer.

## Denenme durumu
Bu script oyun içinde henüz denenmedi. Yalnızca ES5 sözdizimi denetiminden (ESLint, 0 hata) ve Mappet API'sini taklit eden bir Node sınamasından (113 denetim) geçti. HUD'un ekrandaki yeri, NPC şablonu, sesler ve seri vuruş gibi oyuna bağlı kısımlar ilk kurulumda gözle denetlenmelidir.

## Kurulum
1. [doom.js](../../raw/doom.js) ve [doom.js.json](../../raw/doom.js.json) dosyalarını `world/mappet/scripts/` klasörüne koy. Yan dosyada `Unique: 1b` olmalıdır, çünkü oyuncuların anlık enerjisi üst seviyedeki `RT` tablosunda tutulur.
2. [doom_hud.json](../../raw/doom_hud.json) dosyasını `world/mappet/huds/` klasörüne koy. Dosya yoksa enerji aksiyon çubuğunda görünür.
3. Aşağıdaki fonksiyonları tetikleyicilere bağla: tetikleyiciye Script bloğu koy, script `doom`, fonksiyon listedeki adlardan biri.
4. `player_login` ve `player_respawn` tetikleyicilerine [giris()](giris.md) fonksiyonunu bağla (önerilir). Mod açıksa döngü ve HUD geri gelir, uçarken çıkan oyuncuda kalan uçuş izni geri alınır.
5. İstersen `entity_damaged` tetikleyicisine [hasar()](hasar.md) fonksiyonunu bağla: kalkan açıkken vuranı geri iter.
6. Doombot için panoda `doombot` adlı bir NPC şablonu olmalıdır (`default` durumu, yapay zekâ açık). Yoksa `illusion` şablonu denenir.

## Bağlanacak fonksiyonlar
- [main()](main.md): modu açar ya da kapatır. Eğilerek çağrılırsa ayar panelini açar.
