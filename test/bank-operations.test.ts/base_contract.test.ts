import {BaseContract} from "../../src/bank_operations/base_contract";

describe("check BaseContract", () => {
    let contract: BaseContract;
    beforeEach(() => {
        contract = new BaseContract("A-21", "Deniss Ivanov", true)
    })
    afterEach(() => {
        contract.deactivate();
        console.log(`Contract is deactivated`);
    })

    test("all fields work correctly", () => {
        expect(contract.contractId).toBe("A-21");
        expect(contract.clientName). toBe("Deniss Ivanov");
        expect(contract.isActive). toBe(true);
    })
    test("should activate the contract correctly", () => {
        expect(contract.isActive).toBe(true);
    })


    test("should return false if BaseContract is deactivate", () => {
        contract.deactivate()
        expect(contract.isActive).toBe(false);
    })

    test("should return false when status is change  from  is active -to inactive-is active", () => {
        contract.deactivate();
        contract.activate()
        expect(contract.isActive).toBe(true);
    })

})






