

const categoryLinks = document.querySelectorAll(".category-link");

const products = document.querySelectorAll(".mahsolat-item");

categoryLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const selectedCategory = link.dataset.filter;

        categoryLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        products.forEach(function(product) {

            const productCategory = product.dataset.category;

            if (
                 selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
              product.style.display = "";
            } else {
              product.style.display = "none";
            }

        });

    });

});
