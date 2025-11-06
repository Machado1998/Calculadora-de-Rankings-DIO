let Balance = CalcRan (524, 234);
let Ranking = "";

function CalcRan(Victories, Defeats){
    return Victories - Defeats
};

if (Balance <= 10){
        Ranking = "Ferro";
    } else if (Balance >= 11 && Balance <= 20){
        Ranking = "Bronze";
    } else if (Balance >= 21 && Balance <= 50){
        Ranking = "Prata";
    } else if (Balance >= 51 && Balance <= 80){
        Ranking = "Ouro";
    } else if (Balance >= 81 && Balance <= 90){
        Ranking = "Diamante";
    } else if (Balance >= 91 && Balance <= 100){
        Ranking = "Lendário";
    } else if (Balance >= 101){
        Ranking = "Imortal";
    }

     console.log("O herói tem de saldo de vitótias:", Balance, "e está no nível:", Ranking)

    