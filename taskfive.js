 const employees = [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
        ];


 function totalSalaryProvideInMonth(employees){
    let totalMoney=0;
    for (const person of employees){
        if(person.name ==='shahin'){
            const shahinCurrentSalary = person.starting+(person.experience * person.increment)
            console.log('shahin salary:',shahinCurrentSalary)
            totalMoney = totalMoney + shahinCurrentSalary;
        }
        else if(person.name === 'shihab'){
            const shihabCurrentSalary= person.starting+(person.experience * person.increment)
            console.log('shihab salary is :',shihabCurrentSalary)
             totalMoney = totalMoney + shihabCurrentSalary;
        }
        else if(person.name === 'shikot'){
            const shikotCurrentSalary= person.starting+(person.experience * person.increment)
            console.log('shikot salary is :',shikotCurrentSalary)
             totalMoney = totalMoney + shikotCurrentSalary;
        }
        else if(person.name === 'shohel'){
            const shohelCurrentSalary= person.starting+(person.experience * person.increment)
            console.log('shohel salary is :',shohelCurrentSalary)
             totalMoney = totalMoney + shohelCurrentSalary;
        }
    }
    return totalMoney;

 }       
 const speedMoney=totalSalaryProvideInMonth(employees)
 console.log('Company total provided salary amount for a month is :',speedMoney)