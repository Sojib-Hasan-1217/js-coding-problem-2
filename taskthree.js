function calculateElectronicsBudget(laptopQuantity,tabletQuantity,mobileQuantity){
   const laptopPrice = 35000 ;
   const tabletPrice = 15000 ;
   const mobilePrice = 20000 ;
    

   const laptopTotal=laptopQuantity * laptopPrice;
   const tabletTotal=tabletQuantity * tabletPrice;
   const mobileTotal=mobileQuantity * mobilePrice;
   
   const totalBudget= laptopTotal + tabletTotal + mobileTotal;
   return totalBudget;
}
const totalMoneyRequired=calculateElectronicsBudget(1,1,1)
console.log('Totol Money need to buy them is :',totalMoneyRequired)