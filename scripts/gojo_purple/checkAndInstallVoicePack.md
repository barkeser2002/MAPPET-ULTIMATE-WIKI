# gojo_purple.js — checkAndInstallVoicePack() (satır 473)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

```javascript
function checkAndInstallVoicePack(player, server) {
    try {
        var mcDir = java.lang.System.getProperty("user.dir");
        var packDir = new java.io.File(mcDir, "resourcepacks/GojoSoundPack");
        var soundsDir = new java.io.File(packDir, "assets/gojo/sounds");
        
        // Ses dosyaları zaten varsa işlemi atla
        var murasakiFile = new java.io.File(soundsDir, "murasaki.ogg");
        
        if (murasakiFile.exists()) {
            return;
        }
        
        
        // sounds.json yaz
        var jsonFile = new java.io.File(packDir, "assets/gojo/sounds.json");
        var jsonStream = new java.io.FileOutputStream(jsonFile);
        var jsonContent = '{\n' +
        jsonStream.write(new java.lang.String(jsonContent).getBytes("UTF-8"));
        jsonStream.close();
        
        // İndirme işlemini thread ile yap ki oyun donmasın (Rhino Threading)
        new java.lang.Thread(new java.lang.Runnable({
            run: function() {
                var oggUrls = {
                };
                
                var success = true;
                for (var filename in oggUrls) {
                    var dest = new java.io.File(soundsDir, filename);
                    var downloaded = downloadFile(oggUrls[filename], dest.getAbsolutePath());
                    if (!downloaded) success = false;
                }
                
                if (success) {
                } else {
                }
            }
        })).start();
        
    } catch (err) {
    }
}
```
