
async function renderProductTable() {
    var ds = await getProducts()

    console.log("👉 ds", ds);

    GetDom("product-table").innerHTML = ds.map(product => `<tr>
            <td>${product.id}</td>

            <td>
                <img src="${product.img}" width="50" height="50" />
            </td>

            <td>${product.name}</td>

            <td>$${product.price}</td>

            

            <td>${product.type}</td>

            <td>${product.desc}</td>

            <td class="d-flex gap-2">
                <button
                    type="button"
                    class="btn btn-primary btn-lg"
                    data-bs-toggle="modal"
                    data-bs-target="#modalId"
                >
                    Sửa
                </button>                
                <button class="btn btn-danger">Xóa</button>
            </td>
        </tr>
`).join("")
}
renderProductTable();