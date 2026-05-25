let smartHome={
    rooms:3,
    lightsOn:true,
    area:"Sumqayit"
};
smartHome.switchLights=function(){
    smartHome.lightsOn=!smartHome.lightsOn;
    if(smartHome.lightsOn){
        console.log("isiqlar yandi");
    }
    else{
        console.log("isiqlar sondu");
    }
}
smartHome.homeInfo=function(){
    console.log("Otaqlar: "+ smartHome.rooms, "Erazi: "+smartHome.area);
}
console.log(smartHome);
smartHome.switchLights();
smartHome.homeInfo();