class User{
    private _age : number = 0;
    set age(value:number){
        this._age = value;
    }
    get age():number{
        return this._age;
    }
}
const user1 = new User();
user1.age = 25
console.log(user1.age);