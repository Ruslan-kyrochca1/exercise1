var totalPrice = function (_a) {
    var price = _a.price, discount = _a.discount, isInstallment = _a.isInstallment, months = _a.months;
    var discountPrice = 0;
    var payment = 0;
    if (discount)
        discountPrice = price - (price * discount / 100);
    if ((isInstallment) && (months)) {
        payment = discountPrice / months;
    }
    return payment;
};
var price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });
console.log(price); // 6250
