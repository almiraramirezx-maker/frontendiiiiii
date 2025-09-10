import axios from "axios"

function SendData(params) {
    axios.post(`https://backendiiiiii.onrender.com/create/user`, params)

}

export default SendData