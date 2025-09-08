interface Price {
    price: number,
    discount?: number,
    isInstallment: boolean,
    months?: number
}

const totalPrice = ({ price, discount, isInstallment, months } : Price): number => {
    let discountPrice: number = 0;
    let payment: number = 0;
    if (discount) discountPrice = price - (price * discount / 100);
    if((isInstallment)&&(months)) {
        payment = discountPrice / months;
    }
    return payment;
}
    

const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });
console.log(price); // 6250