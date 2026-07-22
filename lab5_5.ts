class FitnessProfile {
    private _weight: number = 0;
    private _height: number = 0;

    set weight(value: number){
        this._weight = value;
    }

    set height(value: number){
        this._height = value;
    }

    get bmi():number{
        return this._weight/this._height**2;
    }
}

const member1 = new FitnessProfile();
member1.height = 1.60;
member1.weight = 58.5
console.log("BMI: ",member1.bmi.toFixed(2));