class Wallet{
    private _balance : number = 0;

    constructor(initialBalance: number){
        this._balance = initialBalance;
    }
    get formattedBalance(): string {
        return `$${this._balance}`;
    }
    get balance(): number {
        return this._balance;
    }
    set balance(value: number) {
        if (value >= 0) {
            this._balance = value;
        } else {
            console.error("ข้อผิดพลาด: ยอดเงิน (Balance) ไม่สามารถเป็นค่าติดลบได้");
        }
    }
    get balanceInTHB(): number {
        return this._balance * 33.5;
    }
}

const myWallet = new Wallet(100);
console.log("ยอดเงินแบบจัดรูปแบบ:", myWallet.formattedBalance);
console.log("ยอดเงินเป็นเงินบาท (THB):", myWallet.balanceInTHB, "บาท");