//Encapsulation is a concept of hiding the information and sharing required information with required classes only. 
//encapsulation is if we kept data as private , but want to access that data outside class, what we have to do is after method we are keeping the data as public and will access , 
// it is like sharing our secrets to trusted ones


class Class1 {

    //data
    private name: string = "Bharath Reddy";
    private age: number = 0;
    private city: string = "Hyderabad";


    //method
    private printData() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

    public getAge():number{
        return this.age;
    }

    public setAge(age:number):void{
        this.age = age;
    }

}


//Outside Class
class Class3 {

    //Method to access the data from class 1 
    printData() {
        let obj = new Class1();
        console.log(`Age: ${obj.getAge()}`);
       
    }

}