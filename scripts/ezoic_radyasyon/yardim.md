# ezoic_radyasyon.js — yardim() (satır 33)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function yardim(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    player.send("§5=========== §dLanetli Güçler Scripti §5===========");
    player.send("§e1. Eşya (Item) Fonksiyon İsimleri:");
    player.send("§7- §fsahte_klon§7: Ormanda seni izleyen sahte klon bırakır.");
    player.send("§7- §fboyun_kir§7: Yakındaki (15 blok) oyuncunun kamerasını sana kilitler.");
    player.send("§7- §flanetli_yuksel§7: Baktığın objeyi veya bloğu havaya kaldırır.");
    player.send("§7- §flanetli_saldir§7: Havaya kalkan objeleri baktığın hedefe mermi gibi fırlatır.");
    player.send("§7- §flanetli_moblar§7: 15 blok etraftaki mobları hedefe sabitler.");
    player.send("§7- §fmermi_dondurma§7: Etrafındaki tüm mermileri/okları havada dondurur (Aç/Kapat).");
    player.send("§7- §fkacis_klonu§7: Tüm eventleri klona kopyalayıp rastgele ışınlanarak kaçarsın.");
    player.send("");
    player.send("§e2. Sohbet (Chat) Kısayolları:");
    player.send("§7- Sohbete §fklon§7 yazarsan: Direkt 'kacis_klonu' çalışır.");
    player.send("§7- Sohbete §fyüksel§7 yazarsan: Baktığın objeyi havaya kaldırır.");
    player.send("§7- Sohbete §fsaldır§7 yazarsan: Havadaki objeleri fırlatır.");
    player.send("§7- Sohbete §fyardım§7 yazarsan: Bu menüyü gösterir.");
    player.send("§5==============================================");
}
```
