import {baseContract} from "../../src/bank_operations/base_contract";
import {DepositContract} from "../../src/bank_operations/deposit_contract";

describe("Total deposit amount calculated", () => {

    test("should return the total deposit amount", async () => {
       const depositCont = new DepositContract ("A-21","Deniss Ivanov",true,10000,0.5);
        expect(depositCont.calculateInterest()). toBe(15000);

    })

})