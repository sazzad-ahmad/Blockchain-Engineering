const transaction = [15, 120, 45, 300, 0, 100];
const threshold = 100;

for(let i = 0; i<transaction.length; i++){
    if(threshold < transaction[i]){
        console.log("Transaction", transaction[i], "is above threshold");
    }
}

for(let i=1; i<=30; i++){
    if(i%3===0 && i%5===0){
        console.log("WebChain", i);
    }else if(i%3===0){
        console.log("Web", i);
    }else if(i%5===0){
        console.log("Chain", i);
    }else{
        console.log(i);
    }
}