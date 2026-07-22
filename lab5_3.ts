class Product{
    private _price : number = 0;
    get price():number{
        return this._price;
    }
    set price(value : number){
        if(value > 0){
            this._price = value;
        }else{
            console.error("ไม่สามารถกำหนกราคาเป็นค่าลบได้");
        }
    }
}
const laptop = new Product();
laptop.price = 25000;
console.log(laptop.price);
const printer = new Product();
printer.price = -10000;
console.log(printer.price);