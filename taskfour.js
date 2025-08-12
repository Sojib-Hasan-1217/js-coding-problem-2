 const phones = [
        { model: "PhoneA", brand: "Iphone", price: 95000 },
        { model: "PhoneB", brand: "Samsung", price: 40000 },
        { model: "PhoneC", brand: "Oppo", price: 26000 },
        { model: "PhoneD", brand: "Nokia", price: 35000 },
        { model: "PhoneE", brand: "Iphone", price: 105000 },
        { model: "PhoneF", brand: "HTC", price: 48000 },
    ];

    function avaragePriceOfPhones(phones){
        let prices=[];
        for (const phone of phones){
            prices.push(phone.price)
        }
        
        let sum =0;
        for (const price of prices){
            sum = sum+ price
        }
        const length=prices.length;
        const avaragePrice=sum/length;
        return avaragePrice;
        
    }
    const totalAvarage=avaragePriceOfPhones(phones);
    console.log(totalAvarage.toFixed(2))
