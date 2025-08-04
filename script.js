var cal = document.getElementById("display");
function addfun(value){
    cal.value+=value;
}
function cleared(){
    cal.value ='';
}
function calculate(){
    try{
        cal.value = eval(cal.value);
    } catch{
        cal.value = 'ERROR';
    }
}