// gọi api  bằng axios -> trả về promise
// try catch -> bắt lỗi khi có lỗi xảy ra



async function renderSanPham() {
    let lsprod = await getProducts()
    console.log("👉 lsprod", lsprod);
    
    // chạy map -
    let html = lsprod.map(prod=>`
        <div class="col-3 col-sm-6 col-md-4">
                        <div class="card my-2">
                            <img
                                class="card-img-top w-100" style="height: 200px; object-fit: cover;"
                                src="${prod.img}"
                                alt="Card image cap"
                            />
                            <div class="card-body">
                                <h5 class="card-title">${prod.name}</h5>
                                <p class="card-text">Giá: ${prod.price.toLocaleString()}đ</p>
                                <a href="/detail.html?id=${prod.id}" class="btn btn-primary">Xem chi tiết</a>
                            </div>  
                            </div>  
                      </div>`).join("");

    
    // console.log("👉 html", html);
    getDomId("lst-sp").innerHTML = html;


}

renderSanPham()


function getDomId(id){
 return document.getElementById(id);
}
getTotalQuantity();

