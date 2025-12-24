
function BillInput({bill,onBillChange}){
    
    return (
        <div>
            <label>How Much was the bill?</label>
            <input type='text' placeholder="Bill value" value={bill} onChange={(e)=> onBillChange(Number(e.target.value))} />
        </div>
    )
}

export default BillInput;