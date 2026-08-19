class Encap
{
    constructor()
    {
        let x,y
    } 

     getx(){
     return this.x
     }

     setx(x){
     this.x=x
     }

     gety(){
     return this.y
     }

     sety(y){
     this.y=y
     }

}

Aobj = new Encap()
Aobj.setx(555)
Aobj.sety(666)
console.log(Aobj.getx())
console.log(Aobj.gety())


