class Cart {
    constructor(id, name, price, img, quantity) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.img = img;
        this.quantity = quantity;
    }
}

let dscart = []


function addToCart(sp) {
    getCart();

    console.log("👉 sp", sp);
    // kta xem sp có trong giỏ hàng hay chưa
    let index = dscart.findIndex(cart => cart.id === sp.id);
    if (index !== -1) {// đã tồn tại
        dscart[index].quantity += 1;
    }
    else {
        let cartItem = new Cart(sp.id, sp.name, sp.price, sp.img, 1);
        dscart.push(cartItem);

    }


    console.log("👉 dscart", dscart);
    saveCart();
    Swal.fire({
        icon: "success",
        title: "Thêm vào giỏ hàng thành công!",
        showConfirmButton: false,
        timer: 1500
    });
    getTotalQuantity();
}

//
function tangGiamSoLuong(id, soLuong) {

}


// xoa gio hang 
function xoaGioHang(id) {

}



// render giao diện giỏ hàng
function renderCart() {
    // render table cart 
    let html = dscart.map(item =>  `
            <tr>
                <td>
                    <img class="w-100" style="height: 100px" src="${item.img}" />
                </td>

                <td>${item.name}</td>

                <td>$${item.price}</td>

                <td>
                    <button class="btn" onclick="tangGiamSoLuong(${item.id},1)">-</button>
                    ${item.quantity}
                    <button class="btn" onclick="tangGiamSoLuong(${item.id}, -1)">+</button>
                </td>

                <td>$${item.price * item.quantity}</td>

                <td>
                    <button class="btn btn-danger" onclick="xoaSP(${item.id})">
                        Xóa
                    </button>
                </td>
            </tr>
        `)
        .join("");

    document.getElementById("cart-body").innerHTML = html;
    //tong-tien
    document.getElementById("tongTien").innerText = dscart.reduce((total, item)=> total +item.price * item.quantity, 0).toLocaleString();

}
//lưu ds cart ở local

function saveCart() {
    localStorage.setItem("dscart", JSON.stringify(dscart));
}
function getCart() {
    let cart = localStorage.getItem("dscart");
    if (cart) {
        dscart = JSON.parse(cart);
    }
}

//hàm lấy ra số lượng sp

getTotalQuantity();
getCart();
renderCart();
