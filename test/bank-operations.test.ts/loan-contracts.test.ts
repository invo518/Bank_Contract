import {baseContract} from "../../src/bank_operations/base_contract";
import {loanContract} from "../../src/bank_operations/loan_contract";

describe("Loan payment test", () => {
    test("Should be calculate total credit payments", async () => {
        const loanContr = new loanContract ("A-21","Deniss Ivanov",true,33000,450,24);
        expect(loanContr.calculateTotalPayment()). toBe(10800);
    })
})