# KilikDegistirflex.js — handler() (satır 23)

[← KilikDegistirflex.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
function handler(c){
    var s=c.getSubject();
    var ctx=s.getUIContext();
    var last=ctx.getLast();
    var data=ctx.getData();
    if(last==="playerList"){
        var name=data.getString("playerList");
        if(name&&name!==""){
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
                tag.setString("Skin",url);
                var updated=mappet.createMorph(tag);
                s.setMorph(updated);
                s.send("\u00a7aSkin guncellendi");
            }else{
                var manual=mappet.createMorph('{Name:"blockbuster.fred_3d",Skin:"'+url+'",ForcedSettings:0b}');
                s.setMorph(manual);
                s.send("\u00a7aSkin manuel eklendi");
            }
        }else{
```
