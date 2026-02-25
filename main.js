function getProducts() {
    console.log("Downlaod")
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Products");
            resolve([
                { id: 101, name: "mAcBook PrO", price: 2500, inStock: true },
                { id: 102, name: "iPhOnE 15", price: 1200, inStock: false },
                { id: 103, name: "AiRpOds mAx", price: 500, inStock: true },
                { id: 104, name: "iPaD AiR", price: 800, inStock: true },
                { id: 105, name: "ApPle WaTcH", price: 400, inStock: false }
            ]);
        }, 2000);
    });
}



async function initInventory() {
    console.log("Este es el inventario");
    try {
        let products = await getProducts();

        const productsDOM = products.map(product => {
            const div = document.createElement("div");

            //toUpperCase arreglo para las letras
            div.textContent = product.name.toUpperCase();

            const button = document.createElement("button");
            button.textContent = "Comprar";

            if (product.inStock === false) {
                button.disabled = true;
                button.textContent = "Agotado";
            }


            button.addEventListener("click", () => {
                const impuesto = 0.15; 
                const impuestoValue = product.price * impuesto;
                const totalPrecio = product.price + impuestoValue;

                console.log("Producto:", product.name);
                console.log("Precio base:", product.price);
                console.log("Impuesto:", impuestoValue);
                console.log("Precio total:", totalPrecio);

                product.inStock = false;
                button.disabled = true;
                button.textContent = "Agotado";
            });

            div.appendChild(button);
            return div;
        });

        const container = document.getElementById("inventory_container");

        productsDOM.forEach(div => {
            container.appendChild(div);
        });

        console.log(products)
    } catch (error) {
        console.log("Pasaron cositas", error)
    }

}

initInventory();




