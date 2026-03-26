import {baseContract} from "./base_contract";
export class InsuranceContract extends baseContract {
    insuranceType:string;
    premium:number;
    termYears:number;

    constructor(contractId:string, name:string, isActive:boolean,insuranceType:string,premium:number, termYears:number) {
        super(contractId, name, isActive);
        this.insuranceType = insuranceType;
        this.premium = premium;
        this.termYears = termYears;

    }
    calculateTotalPremium(){
        return this.premium*this.termYears;

}

}