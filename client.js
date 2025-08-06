const protoLoader = require("@grpc/proto-loader")
const grpc = require("@grpc/grpc-js")
const packageDefination= protoLoader.loadSync("todo.proto",{})
const grpcObject = grpc.loadPackageDefinition(packageDefination);
const todopackage = grpcObject.todoPackage;
const client = new todopackage.todo("localhost:40000", grpc.credentials.createInsecure())
const text = process.argv[2]
client.createTodo({
    "id":1,
    "text": text
},(err,response)=>
{
        console.log("hey"+JSON.stringify(response));
  
})