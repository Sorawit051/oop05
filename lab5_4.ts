class Thermostat{
    private _temperature : number = 25 ;

    get temperature():number{
        return this._temperature;
    }

    set temperature(value : number){
        if(value >=15 && value<=30){
            this._temperature = value;
            console.log("Temperature",value);
        }else{
            console.error("Temperature out of range (15-30°C)");
        }
    }
    
}

const tem = new Thermostat();
tem.temperature = 30;
tem.temperature = 5;

