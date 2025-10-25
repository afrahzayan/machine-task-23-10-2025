for(i=1;i<=6;i++){
    let count=""
  
    for(j=1;j<=i;j++){
        count+=" "
    }
    for(k=6;k>=i;k--){
        if(i%2==0){
            count+="$";
            
        }else{
            count+="*";
            
        }
    }console.log(count);
    
}




