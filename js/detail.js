
// function lấy sản phẩm chi tiết bằng id sanpham


// api lấy cả GET:/product
// api lấy 1 sp GET:/product/{id}
// update: PUT:/product/id
// delete: DELETE:/product/id


//http://127.0.0.1:5500/detail.html?id=5

const param = new URLSearchParams(window.location.search)

const id = param.get("id");

console.log("👉 id", id);
async function GetProductById() {
  try {
    let response = await axios.get(`${API_URL}/Product/${id}`)
    console.log("👉 response.data", response.data);
    renderChiTietSP(response.data);
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
      footer: "<a href=\"#\">Why do I have this issue?</a>"
    });
  }
}


function renderChiTietSP(sp) {
  let html = `<div class="product-image">
        <img 
          src="${sp.img}" 
          alt="${sp.name}"
        />
      </div>

      <div class="product-info">
        <h1>${sp.name}</h1>

        <p class="price">$${sp.price}</p>

        <p class="desc">
         ${sp.desc}
        </p>

        <div class="specs">
          <div class="spec-item">
            <strong>Màn hình:</strong>
            <span>${sp.screen}</span>
          </div>

          <div class="spec-item">
            <strong>Camera sau:</strong>
            <span>${sp.backCamera}</span>
          </div>

          <div class="spec-item">
            <strong>Camera trước:</strong>
            <span>${sp.frontCamera}</span>
          </div>

          <div class="spec-item">
            <strong>Loại:</strong>
            <span>${sp.type}</span>
          </div>
        </div>

        <div class="btn-group">
          <button class="btn btn-buy">Mua ngay</button>
          <button class="btn btn-cart" onclick='handeAddToCart(${JSON.stringify(sp)})'>Thêm vào giỏ hàng</button>
        </div>
      </div>`


  document.getElementById("product-detail").innerHTML = html;
}

function handeAddToCart(sp) {
  addToCart(sp)
}

GetProductById()
getTotalQuantity();