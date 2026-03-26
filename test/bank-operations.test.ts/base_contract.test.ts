import {baseContract} from "../../src/bank_operations/base_contract";

describe("check contract activity", () => {

    test("should return true if base contract is active", async () => {
        const contract = new baseContract("A-23","Deniss Ivanov",true);
        expect(contract.isActive).toBeTruthy();
    })

    test("should return false if base contract is deactivate", async () => {
        const contract = new baseContract("A-23","Deniss Ivanov",false);
        expect(contract.isActive).toBeFalsy()
    })

})

