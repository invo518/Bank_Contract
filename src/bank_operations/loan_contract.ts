import {BaseContract} from "./base_contract";

export class LoanContract extends BaseContract {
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
        return (this.monthlyPayment * this.loanTermMonths);
    }
}