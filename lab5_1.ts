class UserAccount{
    public username : string;
    private password : string;

    constructor(u : string, p : string){
        this.username = u;
        this.password = p;
    }

    public changePassword(oldPass : string, newPass :string){
        if(oldPass === this.password){
            this.password = newPass;
            console.log(`เปลี่ยนรหัสผ่านของบัญชี ${this.username} สำเร็จ`);
        }else{
            console.log("รหัสผ่านเดิมไม่ถูกต้อง");
        }
    }

}

const myacc1 = new UserAccount("sorawit","456");
myacc1.changePassword("1234","123456789");
myacc1.changePassword("456","123")
