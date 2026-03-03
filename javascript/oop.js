
function construct (username,logginCount,signedIn){
    this.username=username;
    this.logginCount=logginCount;
    this.signedIn=signedIn;
    return this;
}
const userone = new construct('iuc',10,false);
console.log(userone);
const usertwo = new construct('haloo',20,true);
console.log(usertwo);
