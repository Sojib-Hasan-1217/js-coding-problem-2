const friends = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function smallName(array){
    let small=array[0].length;
    let shortname=''
    for(const name of friends){
        if(name.length < small){
            small=name.length;
            shortname=name;
        }
    }
    return shortname;
}
const smallname=smallName(friends)
console.log(smallname)