let bagItems;
onLoad();


function onLoad(){
let  bagItemsStr=localStorage.getItem('bagItems');
bagItems=bagItemsStr ? JSON.parse(bagItemsStr) : [];
displayItemsOnHomePage();
diplayBagIcon();
}
function addToBag(itemId){
bagItems.push(itemId);
localStorage.setItem('bagItems',JSON.stringify(bagItems));
diplayBagIcon();
}
function diplayBagIcon(){
  let bagItemItemElement = document.querySelector('.bag-item-count');
  if(bagItems.length>0){
     bagItemItemElement.style.visibility ='visible';
  bagItemItemElement.innerHTML =bagItems.length;
  }else {
    bagItemItemElement.style.visibility ='hidden';
  }
}


function displayItemsOnHomePage(){
  let itemContainerElement = document.querySelector('.items-container');
  if(!itemContainerElement){
    return;
  }
let innerHTML = '';
items.forEach(item => {
  innerHTML += `
<div class="item-container">
<img class="item-image" src="${item.image}" 
alt="item image">
<div class="rating">
  ${item.rating.stars} ⭐ |  ${item.rating.count}
  </div>
    <div class="company-name">${item.company}</div>
      <div class="item-name">${item.item_name}</div>
        <div class="price">
          <span class="Current-price">Rs.${item.current_price}</span>
          <span class="Original-price">Rs.${item.original_price}</span>
          <span class="Discount">${item.discount_percentage} %OFF</span>
        </div>
  <button class="btn-add-bag" onclick ="addToBag(${item.id})">Add to Bag</button>
</div>`
});
itemContainerElement.innerHTML=innerHTML;
}
