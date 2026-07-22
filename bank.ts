class BankAccount{
    public readonly accountNo : string;
    private balance : number = 0;
    constructor(accno:string){
        this.accountNo = accno;
    }

    public deposit(d : number){
        if(d>0){
        this.balance += d;
        console.log("ฝากเงิน " +d+ " บาท เข้าบัญชี "+this.accountNo);
        }else{
            console.error("การฝากเงินต้องฝากเงินด้วยค่าที่ต้องเป็นบวกเท่านั้น");
        }
    }
    public withdraw(w : number){
        if(this.balance){
            console.error(`ยอดเงินในบัญชี ${this.balance} ไม่เพียงพอกับที่ต้องการสอน ${w}`);
        }else{
        this.balance -= w;
        console.log("ถอนเงิน " +w+ " บาท เข้าบัญชี "+this.accountNo+" ยอดเงินคงเหลือ "+this.balance);
        }
    }

    public showBal(){
        return this.balance;
    }
}

const account1 = new BankAccount("123456789");
account1.deposit(500);
account1.deposit(1000);
console.log(account1.accountNo);
console.log(account1.showBal());
account1.withdraw(100);
account1.withdraw(2500);
