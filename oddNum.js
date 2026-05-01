function oddNum(limit){
    let i=1;
    while(i<=limit)
    {
        if(i%2!=0){
             console.log(i," is an odd number");   
        }
        i++;
    }
}
oddNum(25)