const fs=require('fs')
const http=require('http')
/////////
//file system
// const text=fs.readFileSync('./txt/input.txt','utf-8')
// console.log(text)
// const textOut=`This much we know about the avocado : ${text}.\nCreated on ${Date.now()}`;
// fs.writeFileSync('./txt/output.txt',textOut)
// console.log("File written :")
//
///////////////////
//SERVER
http.createServer((req,res)=>{
    res.end("hello from the server")
})jhh