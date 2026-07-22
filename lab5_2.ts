class Book{
    public readonly isbn : string;
    public title : string;
    private isBorrowed : boolean;

    constructor(i : string, t : string, b : boolean){
        this.isbn = i;
        this.title = t;
        this.isBorrowed = b;
    }

    public borrowBook(){
        if(!this.isBorrowed){
            this.isBorrowed = true;
            console.log(`ยืนยันการยืม : ${this.title}`);
        }else{
            console.log(`ยืมไม่สำเร็จ : ${this.title}`);
        }
    }
    
    public returnBook(){
        if(this.isBorrowed){
            this.isBorrowed = false;
            console.log(`คืนสำเร็จ : ${this.title}`);
        }else{
            console.log(`คืนไม่สำเร็จ : ${this.title}`);
        }
    }
}

const book1 = new Book("456789789","OOP with TypeScript",false);
book1.borrowBook();
book1.borrowBook();
book1.returnBook();
book1.returnBook();

