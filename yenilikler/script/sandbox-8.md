# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 8/10 · [önceki](sandbox-7.md) · [sonraki](sandbox-9.md)

- `ops.json`, `whitelist.json`, `banned-players.json`, `banned-ips.json` dosyalarına reddedilen yazım, script bitince diskten geri yüklenir (`ScriptSinkGuard.restoreLists`).
- Script'in kendi thread'leri de hapse tabidir. Mappet'in kendi iş parçacıkları tabi değildir.

## Komut koruması (`MappetCommandGuard`)

Script'in çalıştırdığı komutlar (`executeCommand`, veri bağlamı, NPC AI, event komutları) bu kapıdan geçer. Yasaklı kök adlar:

- `op`, `deop`
- `whitelist`, `ban`, `ban-ip`, `banip`, `pardon`, `pardon-ip`, `pardonip`
- `stop`, `save-off`, `saveoff`, `reload`, `restart`

Kurallar:

- Yalnızca komutun **kök adı** kontrol edilir. `say`, `tellraw`, `title` gibi metin komutlarının içeriği taranmaz.
- `execute` sarmalayıcıdır. `/execute @p ~ ~ ~ op X` yakalanır. İç içe `execute` derinliği en fazla 8'dir; aşılırsa komut reddedilir.
- Başındaki `/`, `minecraft:` ad alanı ve büyük/küçük harf normalize edilir.
- `tp`, `give`, `effect`, `title`, `playsound`, `summon` gibi RP komutları serbesttir.

Örnek (yasaklanan komut):

```js
function main(c) {
    // Engellenir: 'op' yasak. CommandGuard enforce ise komut çalışmaz,
    // konsola [Mappet-CommandGuard] ENGELLENDI satırı düşer.
    c.getPlayer().executeCommand("op Ali");

    // Serbest: RP komutu
    c.getPlayer().executeCommand("effect @p minecraft:speed 10 1");
}
```

## Ayarlar ve komutlar

Ayar dosyası: `config/mappet_security.json > Hardening`. Konsoldan değiştirme: `/mp security set <anahtar> [değer]` (değer verilmezse geçerli değer ve kabul edilen değerler gösterilir). Yalnızca sunucu konsolu.
