# kilikdegistirme.js — handler() (satır 51)

[← kilikdegistirme.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
function handler(c){
    var s=c.getSubject();
    if (!s) return;

    // astro kontrolü — Handler seviyesinde de engelleme
    if (s.getName().toLowerCase() === "astro") {
        s.send("§cBu scripti astro kullanamaz!");
        s.closeUI();
        return;
    }

    var ctx=s.getUIContext();
    if (!ctx || ctx.isClosed()) return;
    
    var last=ctx.getLast();
    var data=ctx.getData();
    
    if(last==="playerList"){
        var name=data.getString("playerList");
        if(name&&name!==""){
            if (name.toLowerCase() === "astro") {
                s.send("§cAstro'u seçemezsin!");
                return;
            }
            mappet.set("__selectedPlayer__",name);
            ctx.get("lbl_selected").label("Secili: \u00a79"+name);
            ctx.sendToPlayer();
        }
    }
    
    if(last==="skinUrl"){
        var url=data.getString("skinUrl").trim();
        mappet.set("__skinUrl__",url);
        if(url.length>0){
            var m=s.getMorph();
            if(m){
                var nbt=mappet.toNBT(m);
                nbt.setString("Skin",url);
                var newMorph=mappet.createMorph(nbt);
                ctx.get("morphDisplay").morph(newMorph,false);
            }else{
                var manual=mappet.createMorph('{Name:"blockbuster.fred_3d",Skin:"'+url+'",ForcedSettings:0b}');
                ctx.get("morphDisplay").morph(manual,false);
            }
        }
    }
    
    if(last==="btn_apply"){
        var url=mappet.get("__skinUrl__");
        if(url&&url!==""){
            var current=s.getMorph();
            if(current){
                var tag=mappet.toNBT(current);
```
