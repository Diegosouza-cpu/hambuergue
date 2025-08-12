// Array para armazenar os itens do carrinho
let cart = [];

// Referências dos elementos do DOM
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const cartDiv = document.getElementById("cart");

// Agora o botão "Adicionar ao Carrinho" está direto no HTML, vamos capturar eles:
document.querySelectorAll(".add-to-cart").forEach((button, index) => {
  button.addEventListener("click", () => {
    // Pegando o cardapio-item pai do botão
    const itemElement = button.closest(".cardapio-item");
    const name = itemElement.querySelector("h3").innerText;
    const priceText = itemElement.querySelector("p").innerText.replace("R$", "").replace(",", ".").trim();
    const price = parseFloat(priceText);

    cart.push({ name, price });
    updateCart();
  });
});

// Atualiza o carrinho: lista de itens, total e contador
function updateCart() {
  cartItems.innerHTML = "";
  let totalPrice = 0;

  cart.forEach((item, index) => {
    totalPrice += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - R$ ${item.price.toFixed(2).replace('.', ',')}`;

    // Botão remover
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remover";
    removeBtn.className = "remove-from-cart";
    removeBtn.onclick = () => {
      cart.splice(index, 1);
      updateCart();
    };

    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });

  total.textContent = `Total: R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
  cartCount.textContent = cart.length;
}

// Abrir/fechar carrinho com o botão flutuante
document.getElementById("cartButton").addEventListener("click", () => {
  cartDiv.classList.toggle("hidden");
});

// Fechar carrinho pelo botão "Fechar"
document.getElementById("closeCart").addEventListener("click", () => {
  cartDiv.classList.add("hidden");
});

// Enviar pedido formatado pelo WhatsApp
document.getElementById("sendOrder").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  let message = "Olá, gostaria de fazer o seguinte pedido:\n";
  cart.forEach(item => {
    message += `- ${item.name} - R$ ${item.price.toFixed(2)}\n`;
  });

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  message += `Total: R$ ${totalPrice.toFixed(2)}`;

  const phone = "5511984290990"; // Troque aqui pelo seu número com DDI e DDD
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

document.querySelectorAll('.filtros button').forEach(btn => {
  btn.addEventListener('click', function() {
    // Remove classe active de todos
    document.querySelectorAll('.filtros button').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const categoria = this.getAttribute('data-categoria');
    document.querySelectorAll('.cardapio-item').forEach(item => {
      if (categoria === 'todos' || item.getAttribute('data-categoria') === categoria) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

document.getElementById('buscaCardapio').addEventListener('input', function() {
  const termo = this.value.toLowerCase();
  document.querySelectorAll('.cardapio-item').forEach(item => {
    const nome = item.querySelector('h3').innerText.toLowerCase();
    item.style.display = nome.includes(termo) ? '' : 'none';
  });
});
// No script.js, ao clicar no botão:
button.classList.add('added');
setTimeout(() => button.classList.remove('added'), 400);