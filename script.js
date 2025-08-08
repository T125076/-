const items = [
  { name: 'きゅうり', img: 'img/きゅうり.jpg' },
  { name: 'じゃがいも', img: 'img/じゃがいも.jpg' },
  { name: 'たまねぎ', img: 'img/たまねぎ.jpg' },
  { name: 'トマト', img: 'img/トマト.jpg' },
  { name: 'にんじん', img: 'img/にんじん.jpg' },
  { name: 'かぼちゃ', img: 'img/かぼちゃ.jpg' },
  { name: 'ゴーヤ', img: 'img/ゴーヤ.jpg' },
  { name: 'ブロッコリー', img: 'img/ブロッコリー.jpg' },
  { name: 'レタス', img: 'img/レタス.jpg' },
  { name: 'なす', img: 'img/なす.jpg' },
  { name: 'チンゲン菜', img: 'img/チンゲン菜.jpg' },
  { name: 'トウモロコシ', img: 'img/トウモロコシ.jpg' },
  { name: 'パセリ', img: 'img/パセリ.jpg' },
  { name: 'パプリカ', img: 'img/パプリカ.jpg' },
  { name: 'アスパラガス', img: 'img/あすぱらがす.jpg' },
  { name: '長ネギ', img: 'img/長ネギ.jpg' }
];

const itemList = document.getElementById("item-list");
const showMoreBtn = document.getElementById("show-more");

let visibleCount = 6;

function renderItems() {
  itemList.innerHTML = '';
  for (let i = 0; i < visibleCount && i < items.length; i++) {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="item-card">
        <img src="${items[i].img}" alt="${items[i].name}">
        <p class="name">${items[i].name}</p>
      </div>`;
    itemList.appendChild(li);
  }

  // ボタンの表示/非表示
  if (visibleCount >= items.length) {
    showMoreBtn.style.display = "none";
  } else {
    showMoreBtn.style.display = "block";
  }
}

showMoreBtn.addEventListener("click", () => {
  visibleCount += 5;
  renderItems();
});

document.addEventListener("DOMContentLoaded", renderItems);