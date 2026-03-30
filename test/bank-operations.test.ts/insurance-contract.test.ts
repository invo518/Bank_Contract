import {BaseContract} from "../../src/bank_operations/base_contract";
import {InsuranceContract} from "../../src/bank_operations/insurance_contract";

describe("Insurance Contract Test", () => {
    let contract: InsuranceContract;
    beforeEach(() => {
        contract = new InsuranceContract("A-21","Deniss Ivanov",true,"health", 300,5)
    })
    test("correct save fields", () => {
        expect(contract.contractId).toBe("A-21");
        expect(contract.clientName).toBe("Deniss Ivanov");
        expect(contract.isActive).toBe(true);
        expect(contract.insuranceType).toBe("health");
        expect(contract.premium).toBe(300);
        expect(contract.termYears).toBe(5);
    })
    test("should calculate total premium for 5 years ", () => {
        expect(contract.calculateTotalPremium()). toBe(1500);
    })
})
describe("Insurance Contract Test for different values", () => {

    test("Should be return 0 if premium is 0",  () => {
        const contract = new InsuranceContract("A-21","Deniss Ivanov",true,"health", 0,5);
        expect(contract.calculateTotalPremium()).toBe(0);
    })
    test("Should calculate total if premium it's a float ",  () => {
        const contract = new InsuranceContract("A-21","Deniss Ivanov",true,"health", 300.50,5);
        expect(contract.calculateTotalPremium()).toBeCloseTo(1502.5);
    })

})

