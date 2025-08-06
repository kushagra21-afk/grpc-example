const protoLoader = require("@grpc/proto-loader")
const grpc = require("@grpc/grpc-js")
const packageDefination= protoLoader.loadSync("todo.proto",{})
const grpcObject = grpc.loadPackageDefinition(packageDefination);
const todopackage = grpcObject.todoPackage;

const server = new grpc.Server()
//You could use createSecure for a secured SSL connection
server.bindAsync("0.0.0.0:40000",grpc.ServerCredentials.createInsecure(), ()=> server.start());
server.addService(todopackage.todo.service, {
    "createTodo": crttodos,
    "readTodos": readtodos
})
const todos=[]
function crttodos(call, callback){
    const item = {
        "id": todos.length +1 ,
        "text":  call.request.text
    }
    todos.push(item)
    callback(null, item)
}
function readtodos(call, callback){
    console.log(call)
}
       