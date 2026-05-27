export const sumOfElemetns =(key , array)=>{

    if(!array) return 0;

    let sum = 0;
    array.map((item)=>{
        let curItem = item[`${key}`];
        //prevent undefined
        if(curItem){
            sum+= curItem;
        }
    })

    return sum;
}
