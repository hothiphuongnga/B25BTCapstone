const API_URL = "https://654a220be182221f8d528fca.mockapi.io"


async function getProducts() {
    try {
        let response = await axios.get(`${API_URL}/Product`);
        console.log(response.data);
        // render giao dien
        return response.data;
        // phân loại 
        

    } catch (err) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            footer: "<a href=\"#\">Why do I have this issue?</a>"
        });

    }

}
function GetDom(id){
    return document.getElementById(id);
}   

function getTotalQuantity() {
    let dscart  =  JSON.parse(localStorage.getItem("dscart")) || [];
    let count = dscart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cart-quantity").innerText = count;

    // 
}