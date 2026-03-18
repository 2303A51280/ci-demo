const{add}=require("./utils");
cconsole.log("Running CI test...");
if(add(2,3)===5){
    console.log("Test passed: add function works correctly.");

    process.exit(0);
}else{
    console.log("Test failed: add function does not work correctly.");
    process.exit(1);
}