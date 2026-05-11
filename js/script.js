let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    let totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalQuantity;
  }
}
updateCartCount();

const addToCartButtons = document.querySelectorAll(".add-to-cart");
addToCartButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const name = this.getAttribute("data-name");
    const price = parseInt(this.getAttribute("data-price"));
    const img = this.closest(".product-card").querySelector("img").src;

    // 2. Kiểm tra xem sản phẩm đã có trong giỏ chưa
    const existingItem = cart.find((item) => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name: name, price: price, image: img, quantity: 1 });
    }

    // 3. Lưu danh sách vào localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    alert(`Đã thêm ${name} vào giỏ hàng!`);
  });
});

// 4.Hàm hiển thị giỏ hàng trên trang Thanh toán
function renderCheckoutCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const emptyCartMsg = document.getElementById("empty-cart-msg");
  const cartItemsContainer = document.getElementById("checkout-cart-items");

  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";
  let totalPrice = 0;

  if (cart.length === 0) {
    emptyCartMsg.style.display = "block";
    cartItemsContainer.style.display = "none";

    document.querySelector(".summary-line .right-align span").innerText = "0đ";
    document.querySelector(".final-price").innerText = "0đ";
  } else {
    emptyCartMsg.style.display = "none";
    cartItemsContainer.style.display = "block";

    cart.forEach((item, index) => {
      const itemHTML = `
                <div style="display: flex; gap: 15px; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee; position: relative; align-items: center;">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
                    <div style="flex: 1;">
                        <h4 style="font-size: 14px; margin-bottom: 5px;">${item.name}</h4>
                        <p style="font-size: 12px; color: #666;">Số lượng: ${item.quantity}</p>
                    </div>
                    <div style="font-weight: bold; font-size: 14px; padding-right: 30px;">
                        ${(item.price * item.quantity).toLocaleString()}đ
                    </div>
                    
                    <!-- Nút Xóa (Icon thùng rác) -->
                    <i class="fas fa-trash-alt" onclick="removeItemFromCart(${index})" 
                       style="color: #ff4757; cursor: pointer; position: absolute; right: 0; font-size: 16px;" 
                       title="Xóa sản phẩm này"></i>
                </div>
            `;
      cartItemsContainer.innerHTML += itemHTML;
      totalPrice += item.price * item.quantity;
    });

    const formattedTotal = totalPrice.toLocaleString() + "đ";
    document.querySelector(".summary-line .right-align span").innerText =
      formattedTotal;
    document.querySelector(".final-price").innerText = formattedTotal;
  }
}

// 5.Hàm xử lý Xóa sản phẩm khỏi giỏ hàng (xóa ngay lập tức)
function removeItemFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCheckoutCart();
  if (typeof updateCartCount === "function") {
    updateCartCount();
  }
}
renderCheckoutCart();

// 6.Form liên hệ
$("#btnSubmitContact").click(function () {
  var name = $("#contactName").val().trim();
  var email = $("#contactEmail").val().trim();
  var message = $("#contactMessage").val().trim();
  var errorMessage = "";

  var hasNumber = /\d/;
  if (name === "") {
    errorMessage += "- Vui lòng nhập Họ và tên.<br>";
  } else if (hasNumber.test(name)) {
    errorMessage += "- Họ và tên không được chứa ký tự số.<br>";
  }

  var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (email === "") {
    errorMessage += "- Email là bắt buộc.<br>";
  } else if (!emailPattern.test(email)) {
    errorMessage += "- Email không đúng định dạng.<br>";
  }

  if (message.length < 20) {
    errorMessage += "- Nội dung liên hệ phải có ít nhất 20 ký tự.<br>";
  }

  if (errorMessage !== "") {
    $("#contactError").html(errorMessage).show();
  } else {
    $("#contactError").hide();
    alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.");
    $("#contactForm")[0].reset();
  }
});

// 7. Chức năng tắt/mở menu mobile
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });

  const links = navLinks.querySelectorAll("a");
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

$("#btnLoginSubmit").click(function () {
  var email = $("#loginEmail").val().trim();
  var password = $("#loginPassword").val().trim();

  if (email === "" || password === "") {
    alert("Vui lòng điền đầy đủ thông tin!");
  } else {
    alert("Đăng nhập thành công!");
    window.location.href = "index.html";
  }
});

$(document).ready(function () {
  // 8. Chức năng tìm kiếm sản phẩm

  $("#searchBtn").click(function (e) {
    e.preventDefault();

    var keyword = $("#searchInput").val().toLowerCase().trim();

    console.log("Đã bấm tìm kiếm. Từ khóa: '" + keyword + "'");

    if (keyword === "") {
      $(".product-card").fadeIn();
    } else {
      $(".product-card").each(function () {
        var productName = $(this).find("h3").text().toLowerCase();
        if (productName.indexOf(keyword) > -1) {
          $(this).fadeIn();
        } else {
          $(this).fadeOut();
        }
      });
    }

    if ($("#shop").length > 0) {
      $("html, body").animate(
        {
          scrollTop: $("#shop").offset().top - 80,
        },
        500,
      );
    }
  });

  //9. Cho phép nhấn enter để tìm kiếm sản phẩm
  $("#searchInput").keypress(function (e) {
    if (e.which == 13) {
      e.preventDefault();
      $("#searchBtn").click();
    }
  });
});
