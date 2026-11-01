// =====================================================================
//  SKIN UI & MORPH COPY SYSTEM (Mappet 1.12.2)
//  Astro isimli oyuncuda çalışmaz ve Astro'nun morphunu korur.
// =====================================================================

function main(c){
    var s=c.getSubject();
    if (!s) return;
    
    // Astro kontrolü — Script Astro isimli oyuncuda çalışmaz
    if (s.getName().toLowerCase() === "astro") {
        s.send("§cBu scripti astro kullanamaz!");
        return;
    }

    var ui=mappet.createUI(c,"handler").background();
    mappet.set("__selectedPlayer__","");
    mappet.set("__skinUrl__","");
    
    var players=c.getServer().getAllPlayers();
    var names=[];
    for(var i=0;i<players.size();i++){
        var name = players.get(i).getName();
        // Astronun morphunun kopyalanmaması için listeden gizle
        if (name.toLowerCase() !== "astro") {
            names.push(name);
        }
    }
    
    var skinInput=ui.textbox("",2048).id("skinUrl");
    skinInput.x(10).y(40).wh(300,20);
    
    var applyBtn=ui.button("Skin Uygula").id("btn_apply");
    applyBtn.x(10).y(70).wh(140,20);
    
    var morphDisplay=ui.morph(mappet.createMorph('{Name:"blockbuster.fred_3d",ForcedSettings:0b}'),false).id("morphDisplay");
    morphDisplay.x(330).y(30).wh(110,170);
    
    var list=ui.stringList(names,-1).id("playerList");
    list.x(10).y(110).wh(300,150);
    
    var copyBtn=ui.button("Kiligi Kopyala").id("btn_copy");
    copyBtn.x(10).y(270).wh(180,20);
    
    var lbl=ui.label("Secili: Yok").id("lbl_selected");
    lbl.x(10).y(300).wh(300,20).color(0x5555FF);
    
    s.openUI(ui);
}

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
            s.send("\u00a7cSkin URL girin");
        }
    }
    
    if(last==="btn_copy"){
        var selected=mappet.get("__selectedPlayer__");
        if(selected&&selected!==""){
            if (selected.toLowerCase() === "astro") {
                s.send("§castro'nun kılığını kopyalayamazsın!");
                return;
            }
            var target=c.getServer().getPlayer(selected);
            if(target){
                var morph=target.getMorph();
                if(morph){
                    s.setMorph(morph);
                    s.send("\u00a7a"+selected+" kiligi kopyalandi");
                }else{
                    s.send("\u00a7cBu oyuncunun kiligi yok");
                }
            }else{
                s.send("\u00a7cOyuncu bulunamadi");
            }
        }else{
            s.send("\u00a7cOnce oyuncu sec");
        }
    }
}