let smartPhone ={};
smartPhone.brand ="Apple";
smartPhone.model= "iPhone16 Pro";
smartPhone.batteryLevel=92;
console.log(smartPhone);
smartPhone.battery= function checkBattery() {
    console.log("Telefonun enerji səviyyəsi: 92%");
}
console.log(smartPhone);
smartPhohe.battery();