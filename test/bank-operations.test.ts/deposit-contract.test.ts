import {BaseContract} from "../../src/bank_operations/base_contract";
import {DepositContract} from "../../src/bank_operations/deposit_contract";

describe("Total deposit amount calculated", () => {
    let contract: DepositContract;
    beforeEach(() => {
        contract = new DepositContract( "A-21","Deniss Ivanov",true,10000,0.05);
    })
    test("check correctly saved deposit fields ", () => {
        expect(contract.contractId).toBe("A-21");
        expect(contract.clientName). toBe("Deniss Ivanov");
        expect(contract.isActive). toBe(true);
        expect(contract.amount).toBe(10000);
        expect(contract.interestRate).toBe(0.05);
    })
    test("should return the total deposit amount", () => {
        expect(contract.calculateInterest()). toBe(500);
    })

})
describe("Deposit Contract Test for different values", () => {

    test("should  be return 0 if amount is 0", () => {
        const contract=new DepositContract("A-21","Deniss Ivanov",true,0,0.05)
        expect(contract.calculateInterest()).toBe(0);
    })

    test("should return 0 when interest rate is 0", () => {
        const contract = new DepositContract("A-21","Deniss",true,10000,0);
        expect(contract.calculateInterest()).toBe(0);
    })
})