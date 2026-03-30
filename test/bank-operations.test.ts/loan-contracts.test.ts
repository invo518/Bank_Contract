import {BaseContract} from "../../src/bank_operations/base_contract";
import {LoanContract} from "../../src/bank_operations/loan_contract";

describe("Loan payment test", () => {
    let contract: LoanContract;
    beforeEach(() => {
        contract = new LoanContract("A-21","Deniss Ivanov",true,33000, 450,24)
    })
    test("correct save fields", () => {
        expect(contract.contractId).toBe("A-21");
        expect(contract.clientName).toBe("Deniss Ivanov");
        expect(contract.isActive).toBe(true);
        expect(contract.loanAmount).toBe(33000);
        expect(contract.monthlyPayment).toBe(450);
        expect(contract.loanTermMonths).toBe(24);
    })
    test("Should be calculate total credit payments", () => {
        expect(contract.calculateTotalPayment()). toBe(10800);
    })
})
    describe("Insurance Contract Test for different values", () => {
    test("Should be return 0 if loan amount is 0", () =>{
        const contract=new LoanContract("A-21","Deniss Ivanov",true,0, 450,24);
        expect(contract.loanAmount).toBe(0);
    })

    test("Should calculate total if month payment it's a float ",  () => {
        const contract=new LoanContract("A-21","Deniss Ivanov",true,33000, 450.75,24);
        expect(contract.calculateTotalPayment()).toBeCloseTo(10818);
    })

})