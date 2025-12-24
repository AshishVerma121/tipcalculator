function FinalBill({bill,firstTip,secondTip}){
    const tip1=  bill*firstTip/100
    const tip2 = bill*secondTip/100
    const total= bill + tip1 + tip2
    return(
        <div>
            <h2>You pay {`$${total} ($${bill} + $${tip1+tip2} tip )`}</h2>
        </div>
    )
}

export default FinalBill