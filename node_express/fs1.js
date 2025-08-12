const fs = require(fs)

fs.writeFile('./text.txt',"helloooo",()=>{
if(err) throw err
console.log('data written');

})