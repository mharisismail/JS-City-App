let cities = ["karachi" , "lahore" , "islamabad" , "quetta" , "peshawar"];
 
function checkCity(){
    let input = document.querySelector("#search");
    let search = input.value.toLowerCase().trim();

    let result = document.querySelector("#result");

    if (cities.includes(search)) {
        result.innerHTML = "You Are pakistani";
    } else {
        result.innerHTML = "You are outsiders.";
    }
       input.value = ""
}