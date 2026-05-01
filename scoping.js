let genderType= "female";
function printGender(){
    let color="brown";
    if(genderType=='female' )
    {
        var age=30;
        let color="pink"
        console.log(color, 'inside if block')
    }
    console.log(color, 'outside if block ,inside function')
}
printGender()
console.log(color, 'outside function')