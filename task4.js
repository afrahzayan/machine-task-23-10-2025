function afrah(string) {
    let letter="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let cap="";
    let small="";

    for(i=0;i<string.length;i++){
        
        if(letter.includes(string[i])){
            cap+=string[i]
        }else{
            small+=string[i]
        }
    }console.log(small+cap);
    
    
}afrah("hElloWOrld")
 afrah("JavaScript")
 afrah("PyTHon")