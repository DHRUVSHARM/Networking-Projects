import dgram from 'dgram'

const socket = dgram.createSocket("udp4")

socket.bind(5550 , "127.0.0.1")

socket.on("listening", () => {
  const addr = socket.address();
  console.log(`listening on ${addr.address}:${addr.port}`);
});


socket.on("message" , (msg , info) => {
    console.log(`got ${msg} from ${info.address} : ${info.port} , ${info.family} , ${info.size}`)
})