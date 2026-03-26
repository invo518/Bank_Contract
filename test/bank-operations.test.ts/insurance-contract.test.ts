import {baseContract} from "../../src/bank_operations/base_contract";
import {InsuranceContract} from "../../src/bank_operations/insurance_contract";

describe("Insurance Contract Test", () => {
    test("Should be calculate total Insurance for 5 years", async () => {
        const insuranceCont = new InsuranceContract ("A-21","Deniss Ivanov",true,"health", 300,5 );
        expect(insuranceCont.calculateTotalPremium()). toBe(1500);
    })

})