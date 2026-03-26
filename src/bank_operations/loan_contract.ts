import {baseContract} from "./base_contract";

export class loanContract extends baseContract {
    loanAmount: number;
    monthlyPayment: number;
    loanTermMonths: number

    constructor(contractId: string, name:string, isActive:boolean, loanAmount: number, monthlyPayment: number, loanTermMonths: number) {
        super(contractId,name,isActive);
        this.loanAmount = loanAmount;
        this.monthlyPayment = monthlyPayment;
        this.loanTermMonths = loanTermMonths;
    }
    calculateTotalPayment(): number {
        return this.monthlyPayment * this.loanTermMonths;
    }
}