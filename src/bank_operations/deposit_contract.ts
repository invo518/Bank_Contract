import {BaseContract} from "./base_contract";

export class DepositContract extends BaseContract {
    amount: number;
    interestRate: number;

    constructor(contractId:string, name:string, isActive:boolean,amount:number,interestRate:number) {
        super(contractId, name, isActive);
        this.amount = amount;
        this.interestRate = interestRate;
    }
    calculateInterest():number{
     return (this.amount * this.interestRate) ;
    }
}
