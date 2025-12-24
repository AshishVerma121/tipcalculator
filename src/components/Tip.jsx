
function Tip({label,tipOptions,tip,onTipPercentageChange}){
    return (
        <div>
            <label>{label}</label>
            <select value={tip} onChange={(e)=> onTipPercentageChange(e.target.value)}>
                {
                    tipOptions.map((el,i)=>
                        <option key={i} value={el.tipPercentage} >{el.text}</option>
                    )
                }
            </select>
        </div>
    )
}

export default Tip;