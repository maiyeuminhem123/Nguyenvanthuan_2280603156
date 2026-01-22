// Câu 1: Constructor Product (kiểu đơn giản cho người mới học)
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    // nếu không truyền isAvailable thì mặc định là true
    this.isAvailable = (isAvailable === undefined) ? true : isAvailable;
}

// --------------------------------------------------
// Câu 2: Khởi tạo mảng products (ít nhất 6 sản phẩm, >=2 danh mục)
var products = [
    new Product(1, 'iPhone 14', 30000000, 5, 'Phone', true),
    new Product(2, 'AirPods Pro', 7000000, 10, 'Accessories', true),
    new Product(3, 'MacBook Pro', 45000000, 2, 'Laptop', true),
    new Product(4, 'USB-C Cable', 200000, 0, 'Accessories', false),
    new Product(5, 'Samsung Galaxy S22', 25000000, 3, 'Phone', true),
    new Product(6, 'Laptop Sleeve', 500000, 7, 'Accessories', true)
];

// Câu 3: Tạo mảng chỉ chứa name và price
var namePriceList = [];
for (var i = 0; i < products.length; i++) {
    namePriceList.push({ name: products[i].name, price: products[i].price });
}
console.log('Câu 3 - Mảng name/price:', namePriceList);

// Câu 4: Lọc sản phẩm còn hàng (quantity > 0)
var inStock = [];
for (var i = 0; i < products.length; i++) {
    if (products[i].quantity > 0) {
        inStock.push(products[i]);
    }
}
console.log('Câu 4 - Sản phẩm còn hàng (quantity > 0):', inStock);

// Câu 5: Kiểm tra có ít nhất 1 sản phẩm giá trên 30.000.000
var hasOver30M = false;
for (var i = 0; i < products.length; i++) {
    if (products[i].price > 30000000) {
        hasOver30M = true;
        break;
    }
}
console.log('Câu 5 - Có sản phẩm > 30.000.000?:', hasOver30M);

// Câu 6: Kiểm tra tất cả sản phẩm thuộc danh mục "Accessories" có đang bán không
var accessories = [];
for (var i = 0; i < products.length; i++) {
    if (products[i].category === 'Accessories') {
        accessories.push(products[i]);
    }
}
var accessoriesAllAvailable = true;
if (accessories.length === 0) {
    accessoriesAllAvailable = false; // không có sản phẩm Accessories
} else {
    for (var j = 0; j < accessories.length; j++) {
        if (accessories[j].isAvailable !== true) {
            accessoriesAllAvailable = false;
            break;
        }
    }
}
console.log('Câu 6 - Tất cả Accessories đang bán?:', accessoriesAllAvailable);

// Câu 7: Tính tổng giá trị kho (price * quantity)
var totalInventoryValue = 0;
for (var i = 0; i < products.length; i++) {
    totalInventoryValue += products[i].price * products[i].quantity;
}
console.log('Câu 7 - Tổng giá trị kho:', totalInventoryValue);

// Câu 8: Dùng for...of duyệt products và in: Tên - Danh mục - Trạng thái
console.log('Câu 8 - Danh sách sản phẩm (Tên - Danh mục - Trạng thái):');
for (var _i = 0; _i < products.length; _i++) {
    var p = products[_i];
    console.log(p.name + ' - ' + p.category + ' - ' + (p.isAvailable ? 'Đang bán' : 'Không bán'));
}

// Câu 9: Dùng for...in để in tên thuộc tính và giá trị của mỗi sản phẩm
console.log('Câu 9 - Thuộc tính và giá trị từng sản phẩm:');
for (var i = 0; i < products.length; i++) {
    var prod = products[i];
    console.log('Sản phẩm #' + prod.id + ':');
    for (var key in prod) {
        if (prod.hasOwnProperty(key)) {
            console.log('  ' + key + ': ' + prod[key]);
        }
    }
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
var sellingNames = [];
for (var i = 0; i < products.length; i++) {
    if (products[i].isAvailable && products[i].quantity > 0) {
        sellingNames.push(products[i].name);
    }
}
console.log('Câu 10 - Tên các sản phẩm đang bán và còn hàng:', sellingNames);

