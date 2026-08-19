
class A
{
    static x = 10
    y= 20
    
    
    static m1(){
        console.log("This is a static method:"+A.x,this.y)//static method can access static variables only, 
        // cannot access non-static variable - this.y
    }
    m2(){
        console.log("This is a non-static method:"+A.x,this.y)//Non-static method can access static and non-variables only
    }

}

console.log(A.x)
const ObjA = new A()
console.log(ObjA.y)
A.m1()
console.log(ObjA.m2(35))

