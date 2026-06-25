 //role check
let role = "admin";

switch(role){
    case "admin":
        console.log("Welcome Admin");
        break;

    case "editor":
        console.log("Welcome Editor");
        break;

    case "customer":
        console.log("Welcome Customer");
        break;

    default:
        console.log("Invalid Role");
}

//value check
let item = "carrot";

switch (item) {
    case "apple":
    case "banana":
    case "mango":
        console.log("It is a Fruit");
        break;

    case "carrot":
    case "potato":
    case "tomato":
        console.log("It is a Vegetable");
        break;

    case "student":
        console.log("It is a Student");
        break;

    default:
        console.log("Unknown Category");
}

// //output
let a = 0; 

switch(a) {
  case 0:
    console.log("What is your name?");
    break;

  case 1:
    console.log("What is your name?");
    break;

  case 2:
    console.log("your name?");
    break;

  case 3:
    console.log("name?");
    break;

  case 4:
    console.log("?");
    break;

  case 5:
    console.log("?");
    break;

  default:
    console.log("!");
}