export class baseContract {
    contractId:string
    name:string
    isActive:boolean

    constructor (contractId:string, name:string, isActive:boolean) {
    this.contractId = contractId
    this.name = name
    this.isActive = isActive
}
 activate ():boolean {
    return this.isActive = true
 }
deactivate():boolean {
    return this.isActive = false
}
}